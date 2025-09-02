import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { quote, swap } from '../controllers/trade.controller.js';

const r = Router();
r.get('/quote', auth, quote);
r.post('/swap', auth, swap);
export default r;
