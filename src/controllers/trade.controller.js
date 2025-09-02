import { prisma } from '../db/prisma.js';
import { decrypt } from '../utils/crypto.js';
import { keypairFromB64, sendJupiterSwapTx } from '../services/solana.service.js';
import { getQuote, getSwapTransaction } from '../services/jupiter.service.js';

export const quote = async (req, res) => {
  const { inputMint, outputMint, amount, slippageBps } = req.query;
  if (!inputMint || !outputMint || !amount) return res.status(400).json({ error: 'inputMint, outputMint, amount required' });
  const data = await getQuote({ inputMint, outputMint, amount, slippageBps: slippageBps ? Number(slippageBps) : 50 });
  res.json(data);
};

export const swap = async (req, res) => {
  const userId = req.user.id;
  const { quoteResponse } = req.body;
  if (!quoteResponse) return res.status(400).json({ error: 'quoteResponse required' });

  const wallet = await prisma.wallet.findUnique({ where: { userId } });
  if (!wallet) return res.status(404).json({ error: 'No wallet' });

  // persist trade record
  const trade = await prisma.trade.create({
    data: {
      userId,
      inputMint: quoteResponse.inputMint,
      outputMint: quoteResponse.outputMint,
      amountIn: String(quoteResponse.inAmount || quoteResponse.inputAmount || ''),
      quoteJson: quoteResponse,
      status: 'pending'
    }
  });

  // ask Jupiter to build swap tx for this wallet
  const swapTx = await getSwapTransaction({ quoteResponse, userPublicKey: wallet.publicKey });

  // custodial signing (we hold the key)
  const kp = keypairFromB64(decrypt(wallet.encryptedSecretKey));
  const signature = await sendJupiterSwapTx(swapTx.swapTransaction, kp);

  await prisma.trade.update({ where: { id: trade.id }, data: { swapTxSig: signature, status: 'sent' } });
  res.json({ tradeId: trade.id, signature });
};
