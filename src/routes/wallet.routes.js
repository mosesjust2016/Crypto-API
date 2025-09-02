import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { createUserWallet, getWallet, getBalance, send, airdropDevnet } from '../controllers/wallet.controller.js';

const r = Router();

/**
 * @openapi
 * /wallet/create:
 *   post:
 *     summary: Create a new wallet for the authenticated user
 *     tags: [Wallet]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Wallet created successfully
 *       400:
 *         description: Wallet already exists
 */
r.post('/create', auth, createUserWallet);

/**
 * @openapi
 * /wallet:
 *   get:
 *     summary: Get the user’s wallet details
 *     tags: [Wallet]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Wallet details retrieved
 */
r.get('/', auth, getWallet);

/**
 * @openapi
 * /wallet/balance:
 *   get:
 *     summary: Get wallet balance in SOL
 *     tags: [Wallet]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Balance fetched successfully
 */
r.get('/balance', auth, getBalance);

/**
 * @openapi
 * /wallet/send:
 *   post:
 *     summary: Send SOL to another wallet
 *     tags: [Wallet]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               recipient:
 *                 type: string
 *                 example: 9xQeWv...
 *               amount:
 *                 type: number
 *                 example: 0.1
 *     responses:
 *       200:
 *         description: Transaction successful
 *       400:
 *         description: Transaction failed
 */
r.post('/send', auth, send);

/**
 * @openapi
 * /wallet/airdrop:
 *   post:
 *     summary: Request an airdrop of SOL (Devnet only)
 *     tags: [Wallet]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Airdrop successful
 */
r.post('/airdrop', auth, airdropDevnet);

export default r;
