import { describe, expect, it } from 'vitest';
import {
  hashPassword,
  signSessionToken,
  verifyPassword,
  verifySessionToken,
} from '../src/auth/authService.js';

describe('auth', () => {
  it('hashes and verifies passwords with scrypt', () => {
    const hash = hashPassword('super-secret-password');
    expect(hash.includes(':')).toBe(true);
    expect(verifyPassword('super-secret-password', hash)).toBe(true);
    expect(verifyPassword('wrong-password', hash)).toBe(false);
    expect(verifyPassword('anything', 'malformed')).toBe(false);
  });

  it('signs and verifies HMAC session tokens and rejects expired or tampered tokens', () => {
    const secret = 'test-session-secret-123456';
    const now = 1_700_000_000_000;
    const token = signSessionToken('admin', secret, now);

    expect(verifySessionToken(token, secret, 'admin', now + 1000)).toBe(true);
    expect(verifySessionToken(token, secret, 'other-user', now + 1000)).toBe(false);
    expect(verifySessionToken(token, 'wrong-secret', 'admin', now + 1000)).toBe(false);
    expect(verifySessionToken(token, secret, 'admin', now + 10 * 24 * 60 * 60 * 1000)).toBe(false);
    expect(verifySessionToken(`${token}tampered`, secret, 'admin', now + 1000)).toBe(false);
  });
});
