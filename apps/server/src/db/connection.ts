import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Database from 'better-sqlite3';
import { drizzle as drizzleSqlite, type BetterSQLite3Database } from 'drizzle-orm/better-sqlite3';
import { migrate as migrateSqlite } from 'drizzle-orm/better-sqlite3/migrator';
import { drizzle as drizzlePg, type NodePgDatabase } from 'drizzle-orm/node-postgres';
import { migrate as migratePg } from 'drizzle-orm/node-postgres/migrator';
import { Pool } from 'pg';
import * as sqliteSchema from './schema/sqlite.js';
import * as pgSchema from './schema/pg.js';

export type DbDialect = 'sqlite' | 'postgresql';

export type DbConnection =
  | {
      dialect: 'sqlite';
      db: BetterSQLite3Database<typeof sqliteSchema>;
      sqlite: Database.Database;
      close: () => Promise<void>;
    }
  | {
      dialect: 'postgresql';
      db: NodePgDatabase<typeof pgSchema>;
      pool: Pool;
      close: () => Promise<void>;
    };

function resolveMigrationsDir(dialect: 'sqlite' | 'pg'): string {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const adjacent = path.join(here, 'migrations', dialect);
  if (fs.existsSync(adjacent)) {
    return adjacent;
  }
  const srcFallback = path.resolve(here, '..', '..', 'src', 'db', 'migrations', dialect);
  if (fs.existsSync(srcFallback)) {
    return srcFallback;
  }
  throw new Error(`Migrations directory not found for ${dialect}: checked ${adjacent} and ${srcFallback}`);
}

export function isPostgresUrl(databaseUrl?: string): boolean {
  if (!databaseUrl) return false;
  return databaseUrl.startsWith('postgres://') || databaseUrl.startsWith('postgresql://');
}

export function resolveSqlitePath(configDir: string, databaseUrl?: string): string {
  if (!databaseUrl) {
    return path.join(configDir, 'danga.db');
  }
  if (databaseUrl === ':memory:' || databaseUrl === 'file::memory:') {
    return ':memory:';
  }
  if (databaseUrl.startsWith('sqlite://')) {
    return databaseUrl.slice('sqlite://'.length);
  }
  if (databaseUrl.startsWith('file:')) {
    return databaseUrl.slice('file:'.length);
  }
  return databaseUrl;
}

export async function openDatabase(options: {
  configDir: string;
  databaseUrl?: string;
}): Promise<DbConnection> {
  if (isPostgresUrl(options.databaseUrl)) {
    const pool = new Pool({
      connectionString: options.databaseUrl,
    });
    const db = drizzlePg(pool, { schema: pgSchema });
    await migratePg(db, { migrationsFolder: resolveMigrationsDir('pg') });
    return {
      dialect: 'postgresql',
      db,
      pool,
      close: async () => {
        await pool.end();
      },
    };
  }

  const dbPath = resolveSqlitePath(options.configDir, options.databaseUrl);
  if (dbPath !== ':memory:') {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  }
  const sqlite = new Database(dbPath);
  sqlite.pragma('journal_mode = WAL');
  sqlite.pragma('foreign_keys = ON');
  sqlite.pragma('busy_timeout = 5000');

  const db = drizzleSqlite(sqlite, { schema: sqliteSchema });
  migrateSqlite(db, { migrationsFolder: resolveMigrationsDir('sqlite') });

  return {
    dialect: 'sqlite',
    db,
    sqlite,
    close: async () => {
      sqlite.close();
    },
  };
}
