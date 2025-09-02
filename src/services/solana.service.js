import {
  Connection, Keypair, PublicKey, SystemProgram, Transaction,
  VersionedTransaction, LAMPORTS_PER_SOL
} from '@solana/web3.js';
import { config } from '../config/env.js';

export const connection = new Connection(config.solanaRpcUrl, 'confirmed');

export const createWallet = () => {
  const kp = Keypair.generate();
  return {
    publicKey: kp.publicKey.toBase58(),
    secretKey: Buffer.from(kp.secretKey).toString('base64')
  };
};

export const keypairFromB64 = (b64) => Keypair.fromSecretKey(Buffer.from(b64, 'base64'));

export const getBalanceSol = async (pubkeyStr) => {
  const lamports = await connection.getBalance(new PublicKey(pubkeyStr));
  return lamports / LAMPORTS_PER_SOL;
};

export const sendSol = async (fromKp, toAddress, amountSol) => {
  const toPubkey = new PublicKey(toAddress);
  const lamports = BigInt(Math.round(amountSol * LAMPORTS_PER_SOL));
  const tx = new Transaction().add(SystemProgram.transfer({
    fromPubkey: fromKp.publicKey, toPubkey, lamports: Number(lamports)
  }));
  tx.feePayer = fromKp.publicKey;
  const { blockhash, lastValidBlockHeight } = await connection.getLatestBlockhash();
  tx.recentBlockhash = blockhash;
  tx.sign(fromKp);
  const sig = await connection.sendRawTransaction(tx.serialize());
  await connection.confirmTransaction({ signature: sig, blockhash, lastValidBlockHeight }, 'confirmed');
  return sig;
};

export const sendJupiterSwapTx = async (swapTransactionB64, signerKp) => {
  let sig;
  const raw = Buffer.from(swapTransactionB64, 'base64');
  try {
    // Try versioned
    const vtx = VersionedTransaction.deserialize(raw);
    vtx.sign([signerKp]);
    sig = await connection.sendRawTransaction(vtx.serialize());
  } catch {
    // Fallback legacy
    const ltx = Transaction.from(raw);
    ltx.partialSign(signerKp);
    sig = await connection.sendRawTransaction(ltx.serialize());
  }
  return sig;
};
