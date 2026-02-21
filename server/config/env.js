import dotenv from 'dotenv';

dotenv.config();

const toNumber = (value, fallback) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: toNumber(process.env.PORT, 8787),
  mongodbUri: process.env.MONGODB_URI || '',
  aiProvider: process.env.AI_PROVIDER || 'openrouter',
  openRouterApiKey: process.env.OPENROUTER_API_KEY || '',
  openRouterModel: process.env.OPENROUTER_MODEL || 'deepseek/deepseek-r1-0528:free',
  jwtSecret: process.env.JWT_SECRET || 'dev-secret-change-in-production'
};

export function validateRequiredEnv() {
  if (!env.mongodbUri) {
    throw new Error('Missing MONGODB_URI in environment variables.');
  }

  if (!env.openRouterApiKey) {
    console.warn('⚠ Missing OPENROUTER_API_KEY — AI validation will be skipped.');
  }
}
