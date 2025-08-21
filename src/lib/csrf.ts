import { cookies } from 'next/headers';
import { randomBytes, timingSafeEqual } from 'crypto';

const COOKIE = 'mm_csrf';

export function issueCsrf(): string {
  const token = randomBytes(32).toString('hex');
  cookies().set(COOKIE, token, { httpOnly: true, sameSite: 'lax', secure: false, path: '/' });
  return token;
}

export function verifyCsrf(tokenFromClient: string): boolean {
  const stored = cookies().get(COOKIE)?.value ?? '';
  const a = Buffer.from(stored);
  const b = Buffer.from(tokenFromClient ?? '');
  return a.length === b.length && timingSafeEqual(a, b);
}
