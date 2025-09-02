import { prisma } from '../db/prisma.js';
import { encrypt, decrypt } from '../utils/crypto.js';
import { createWallet, getBalanceSol, keypairFromB64, sendSol, connection } from '../services/solana.service.js';

export const createUserWallet = async (req, res) => {
  const userId = req.user.id;
  const existing = await prisma.wallet.findUnique({ where: { userId } });
  if (existing) return res.status(400).json({ error: 'Wallet already exists' });

  const { publicKey, secretKey } = createWallet();
  const encryptedSecretKey = encrypt(secretKey);

  const wallet = await prisma.wallet.create({
    data: { userId, publicKey, encryptedSecretKey }
  });
  res.json({ publicKey: wallet.publicKey });
};

export const getWallet = async (req, res) => {
  const userId = req.user.id;
  const wallet = await prisma.wallet.findUnique({ where: { userId } });
  if (!wallet) return res.status(404).json({ error: 'No wallet' });
  res.json({ publicKey: wallet.publicKey });
};

export const getBalance = async (req, res) => {
  const userId = req.user.id;
  const wallet = await prisma.wallet.findUnique({ where: { userId } });
  if (!wallet) return res.status(404).json({ error: 'No wallet' });
  const sol = await getBalanceSol(wallet.publicKey);
  res.json({ sol });
};

// devnet helper for testing only
export const airdropDevnet = async (req, res) => {
  const userId = req.user.id;
  const wallet = await prisma.wallet.findUnique({ where: { userId } });
  if (!wallet) return res.status(404).json({ error: 'No wallet' });
  const { amountSol = 0.1 } = req.body;
  const sig = await connection.requestAirdrop(wallet.publicKey, Math.floor(amountSol * 1e9));
  res.json({ signature: sig });
};

export const send = async (req, res) => {
  const userId = req.user.id;
  const { to, amountSol } = req.body;
  if (!to || !amountSol) return res.status(400).json({ error: 'to, amountSol required' });

  const wallet = await prisma.wallet.findUnique({ where: { userId } });
  if (!wallet) return res.status(404).json({ error: 'No wallet' });

  const kp = keypairFromB64(decrypt(wallet.encryptedSecretKey));
  const signature = await sendSol(kp, to, Number(amountSol));

  const record = await prisma.transfer.create({
    data: { userId, toAddress: to, amountSol: amountSol.toString(), signature, status: 'sent' }
  });
  res.json({ signature, transferId: record.id });
};
