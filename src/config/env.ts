import dotenv from 'dotenv';

dotenv.config();

export const config = Object.freeze({
  port: process.env.PORT || 3000,
  host: process.env.HOST || '0.0.0.0',
});
