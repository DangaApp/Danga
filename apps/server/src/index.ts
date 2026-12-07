import 'dotenv/config';
import { createApp } from './app.js';
import { loadConfig } from './config.js';

async function main(): Promise<void> {
  const config = loadConfig();
  const ctx = await createApp({ config });

  const handleSignal = async (signal: string) => {
    ctx.app.log.info({ signal }, 'Shutting down Danga server...');
    await ctx.shutdown();
    process.exit(0);
  };

  process.on('SIGINT', () => void handleSignal('SIGINT'));
  process.on('SIGTERM', () => void handleSignal('SIGTERM'));

  await ctx.app.listen({
    port: config.port,
    host: config.host,
  });
  ctx.app.log.info(
    { port: config.port, host: config.host, dialect: ctx.db.dialect },
    'Danga server listening',
  );
}

main().catch((err) => {
  console.error('Fatal startup error:', err);
  process.exit(1);
});
