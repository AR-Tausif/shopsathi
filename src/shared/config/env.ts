import dotenv from 'dotenv';

dotenv.config({quiet:true});

interface IConfig {
  PORT: number;
  NODE_ENV: string;
  HOST: string;
  GITHUB_TOKEN: string;
  CACHE_DURATION_MS: number;
}

export const CONFIG :IConfig = {
PORT: parseInt(process.env.PORT || '3000', 10),
NODE_ENV: process.env.NODE_ENV || 'development',
HOST: process.env.HOST || '0.0.0.0',
GITHUB_TOKEN: process.env.GITHUB_TOKEN || '',
CACHE_DURATION_MS: 5 * 60 * 1000, // 5 Minutes
};

export default CONFIG;