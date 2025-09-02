import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { requestCashout, getCashout } from '../controllers/cashout.controller.js';

const r = Router();
r.post('/request', auth, requestCashout);
r.get('/:id', auth, getCashout);
export default r;
