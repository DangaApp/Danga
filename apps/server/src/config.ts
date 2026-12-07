import path from 'node:path';
import { z } from 'zod';

const envSchema = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(8080),
  HOST: z.string().min(1).default('0.0.0.0'),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent']).default('info'),
  CONFIG_DIR: z.string().min(1).default('./data/config'),
  LIBRARY_DIR: z.string().min(1).default('./data/library'),
  DATABASE_URL: z.string().optional(),
  AUTH_MODE: z.enum(['none', 'forms']).optional(),
  PLAYWRIGHT_HEADLESS: z
    .string()
    .optional()
    .transform((v) => (v === undefined ? true : v.toLowerCase() !== 'false')),
  STATIC_DIR: z.string().optional(),
});

export interface AppConfig {
  port: number;
  host: string;
  logLevel: 'fatal' | 'error' | 'warn' | 'info' | 'debug' | 'trace' | 'silent';
  configDir: string;
  libraryDir: string;
  coversDir: string;
  databaseUrl: string | undefined;
  authModeOverride: 'none' | 'forms' | undefined;
  playwrightHeadless: boolean;
  staticDir: string | undefined;
  version: string;
}

export function loadConfig(env: NodeJS.ProcessEnv = process.env): AppConfig {
  const parsed = envSchema.parse(env);
  const configDir = path.resolve(parsed.CONFIG_DIR);
  const libraryDir = path.resolve(parsed.LIBRARY_DIR);
  return {
    port: parsed.PORT,
    host: parsed.HOST,
    logLevel: parsed.LOG_LEVEL,
    configDir,
    libraryDir,
    coversDir: path.join(configDir, 'covers'),
    databaseUrl: parsed.DATABASE_URL?.trim() ? parsed.DATABASE_URL.trim() : undefined,
    authModeOverride: parsed.AUTH_MODE,
    playwrightHeadless: parsed.PLAYWRIGHT_HEADLESS,
    staticDir: parsed.STATIC_DIR?.trim() ? path.resolve(parsed.STATIC_DIR.trim()) : undefined,
    version: '0.1.0',
  };
}
