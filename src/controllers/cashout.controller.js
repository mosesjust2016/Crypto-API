import { prisma } from '../db/prisma.js';
import { initiatePayout } from '../services/cashout.service.js';

export const requestCashout = async (req, res) => {
  const userId = req.user.id;
  const { amountFiat, currency, method, accountRef } = req.body;
  if (!amountFiat || !currency || !method || !accountRef) return res.status(400).json({ error: 'amountFiat, currency, method, accountRef required' });

  const co = await prisma.cashout.create({
    data: { userId, amountFiat, currency, method, accountRef, status: 'requested' }
  });

  // In a real worker/queue, you’d lock crypto, convert on a CEX or P2P, then pay out:
  const r = await initiatePayout({ amount: amountFiat, currency, method, accountRef });
  await prisma.cashout.update({ where: { id: co.id }, data: { status: 'processing' } });

  res.json({ cashoutId: co.id, status: 'processing', provider: r.provider, providerRef: r.providerRef });
};

export const getCashout = async (req, res) => {
  const id = Number(req.params.id);
  const co = await prisma.cashout.findUnique({ where: { id } });
  if (!co) return res.status(404).json({ error: 'Not found' });
  res.json(co);
};
