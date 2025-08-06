import { config } from '@/config';
import crypto from 'crypto';

/**
 * Generates a random token
 * @returns The generated token
 */
export function generateRandomToken(length: number = 16) {
  const nonce = crypto.randomBytes(length).toString('hex');
  const signature = crypto
    .createHmac('sha256', config.jwt_secret as string)
    .update(nonce)
    .digest('hex');
  return `${nonce}:${signature}`;
}
