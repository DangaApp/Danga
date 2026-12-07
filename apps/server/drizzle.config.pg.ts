import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  schema: './src/db/schema/pg.ts',
  out: './src/db/migrations/pg',
  dialect: 'postgresql',
});
