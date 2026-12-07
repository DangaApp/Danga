import crypto from 'node:crypto';
import type { AuthStatusDto } from '@danga/shared';
import type { SettingsService } from '../settings/settingsService.js';

export const SESSION_COOKIE_NAME = 'danga_session';
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

interface SessionPayload {
  sub: string;
  exp: number;
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, expectedHex] = parts;
  if (!salt || !expectedHex) return false;
  const expected = Buffer.from(expectedHex, 'hex');
  const actual = crypto.scryptSync(password, salt, 64);
  if (expected.length !== actual.length) return false;
  return crypto.timingSafeEqual(expected, actual);
}

export function signSessionToken(username: string, secret: string, nowMs = Date.now()): string {
  const payload: SessionPayload = {
    sub: username,
    exp: nowMs + SESSION_TTL_MS,
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifySessionToken(
  token: string | undefined,
  secret: string,
  expectedUsername: string,
  nowMs = Date.now(),
): boolean {
  if (!token || !secret || !expectedUsername) return false;
  const dot = token.indexOf('.');
  if (dot <= 0) return false;
  const encoded = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  if (!encoded || !sig) return false;

  const expectedSig = crypto.createHmac('sha256', secret).update(encoded).digest('base64url');
  const sigBuf = Buffer.from(sig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return false;
  }

  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as SessionPayload;
    if (payload.sub !== expectedUsername) return false;
    if (typeof payload.exp !== 'number' || payload.exp <= nowMs) return false;
    return true;
  } catch {
    return false;
  }
}

export function timingSafeEqualStrings(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export class AuthService {
  constructor(private readonly settings: SettingsService) {}

  async getStatus(sessionCookie?: string, apiKeyHeader?: string): Promise<AuthStatusDto> {
    const auth = await this.settings.getAuthInternal();
    const authRequired = auth.mode === 'forms';
    const needsSetup = authRequired && (!auth.username || !auth.passwordHash);

    let authenticated = !authRequired;
    if (authRequired) {
      if (apiKeyHeader && timingSafeEqualStrings(apiKeyHeader, auth.apiKey)) {
        authenticated = true;
      } else if (verifySessionToken(sessionCookie, auth.sessionSecret, auth.username)) {
        authenticated = true;
      }
    }

    return {
      authRequired,
      mode: auth.mode,
      authenticated,
      needsSetup,
      username: auth.username || null,
    };
  }

  async setupCredentials(username: string, password: string): Promise<string> {
    const auth = await this.settings.getAuthInternal();
    if (auth.passwordHash) {
      throw new Error('Authentication is already configured');
    }
    const passwordHash = hashPassword(password);
    await this.settings.updateAuthInternal({
      mode: 'forms',
      username,
      passwordHash,
    });
    return signSessionToken(username, auth.sessionSecret);
  }

  async login(username: string, password: string): Promise<string | null> {
    const auth = await this.settings.getAuthInternal();
    if (!auth.username || !auth.passwordHash) {
      return null;
    }
    if (username !== auth.username) {
      return null;
    }
    if (!verifyPassword(password, auth.passwordHash)) {
      return null;
    }
    return signSessionToken(auth.username, auth.sessionSecret);
  }

  async isAuthorizedRequest(options: {
    sessionCookie?: string;
    apiKey?: string;
  }): Promise<boolean> {
    const auth = await this.settings.getAuthInternal();
    if (auth.mode === 'none') {
      return true;
    }
    if (options.apiKey && timingSafeEqualStrings(options.apiKey, auth.apiKey)) {
      return true;
    }
    return verifySessionToken(options.sessionCookie, auth.sessionSecret, auth.username);
  }
}
