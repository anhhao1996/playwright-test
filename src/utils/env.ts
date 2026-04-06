export const ENV = {
  BASE_URL: process.env.BASE_URL || 'https://hao-vibecode.vercel.app',
  CI: !!process.env.CI,
  TIMEOUT: Number(process.env.TIMEOUT) || 30_000,
} as const;
