import { Router } from 'express';
import authRoutes from './auth.routes.js';
import walletRoutes from './wallet.routes.js';
import tradeRoutes from './trade.routes.js';
import cashoutRoutes from './cashout.routes.js';

const r = Router();
r.use('/auth', authRoutes);
r.use('/wallet', walletRoutes);
r.use('/trade', tradeRoutes);
r.use('/cashout', cashoutRoutes);

export default r;
