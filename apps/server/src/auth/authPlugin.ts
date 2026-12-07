import type { FastifyInstance, FastifyRequest } from 'fastify';
import { AuthService, SESSION_COOKIE_NAME } from './authService.js';

const PUBLIC_API_PATHS = new Set([
  '/api/v1/health',
  '/api/v1/auth/status',
  '/api/v1/auth/login',
  '/api/v1/auth/logout',
  '/api/v1/auth/setup',
]);

export function extractApiKey(req: FastifyRequest): string | undefined {
  const headerVal = req.headers['x-api-key'];
  if (typeof headerVal === 'string' && headerVal.trim()) {
    return headerVal.trim();
  }
  const query = req.query as Record<string, unknown> | undefined;
  if (query && typeof query.apikey === 'string' && query.apikey.trim()) {
    return query.apikey.trim();
  }
  return undefined;
}

export function registerAuthHook(app: FastifyInstance, authService: AuthService): void {
  app.addHook('onRequest', async (req, reply) => {
    const urlPath = req.url.split('?')[0] ?? req.url;
    if (!urlPath.startsWith('/api/v1/')) {
      return;
    }
    if (PUBLIC_API_PATHS.has(urlPath)) {
      return;
    }

    const sessionCookie = req.cookies[SESSION_COOKIE_NAME];
    const apiKey = extractApiKey(req);
    const ok = await authService.isAuthorizedRequest({ sessionCookie, apiKey });
    if (!ok) {
      return reply.code(401).send({ error: 'Unauthorized' });
    }
  });
}
