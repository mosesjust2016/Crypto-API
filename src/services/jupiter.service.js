import axios from 'axios';
import { config } from '../config/env.js';

const base = config.jupiterBase; // e.g., https://lite-api.jup.ag/swap/v1

export const getQuote = async ({ inputMint, outputMint, amount, slippageBps = 50 }) => {
  const url = `${base}/quote`;
  const { data } = await axios.get(url, {
    params: {
      inputMint,
      outputMint,
      amount,          // in smallest units (e.g., lamports)
      slippageBps,     // 50 = 0.50%
      swapMode: 'ExactIn'
    },
    timeout: 12000
  });
  return data; // full quote response
};

export const getSwapTransaction = async ({ quoteResponse, userPublicKey }) => {
  const url = `${base}/swap`;
  const { data } = await axios.post(url, {
    quoteResponse,
    userPublicKey,
    wrapAndUnwrapSol: true,
    asLegacyTransaction: true // easier server-side signing; remove if you prefer versioned
  }, { timeout: 15000 });
  // data.swapTransaction is base64
  return data;
};
