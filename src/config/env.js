import 'dotenv/config';

export const config = {
  port: process.env.PORT || 3000,
  env: process.env.NODE_ENV || 'development',
  jwtSecret: process.env.JWT_SECRET,
  dbUrl: process.env.DATABASE_URL,
  keySecret: process.env.KEY_ENCRYPTION_SECRET,
  solanaRpcUrl: process.env.SOLANA_RPC_URL,
  jupiterBase: process.env.JUPITER_BASE
};
