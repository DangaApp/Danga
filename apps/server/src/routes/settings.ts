import type { FastifyInstance } from 'fastify';
import {
  namingPreviewSchema,
  renderChapterFileName,
  renderSeriesFolderName,
  updateSettingsSchema,
  webhookConfigSchema,
} from '@danga/shared';
import { hashPassword } from '../auth/authService.js';
import type { WebhookService } from '../integrations/webhooks.js';
import type { SyncScheduler } from '../jobs/scheduler.js';
import type { SettingsService } from '../settings/settingsService.js';

export function registerSettingsRoutes(
  app: FastifyInstance,
  deps: {
    settings: SettingsService;
    webhooks: WebhookService;
    scheduler: SyncScheduler;
  },
): void {
  app.get('/api/v1/settings', async () => {
    return deps.settings.getPublicSettings();
  });

  app.patch('/api/v1/settings', async (req, reply) => {
    const parsed = updateSettingsSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: parsed.error.flatten() });
    }
    const data = parsed.data;
    if (data.naming) {
      await deps.settings.updateNaming(data.naming);
    }
    if (data.sources) {
      await deps.settings.updateSources(data.sources);
      await deps.scheduler.reschedule();
    }
    if (data.auth) {
      const currentAuth = await deps.settings.getAuthInternal();
      const nextMode = data.auth.mode ?? currentAuth.mode;
      const nextUsername = data.auth.username ?? currentAuth.username;
      const nextHash = data.auth.password ? hashPassword(data.auth.password) : currentAuth.passwordHash;
      if (nextMode === 'forms' && (!nextUsername || !nextHash)) {
        return reply
          .code(400)
          .send({ error: 'Enabling forms authentication requires a username and password' });
      }
      await deps.settings.updateAuthInternal({
        mode: nextMode,
        username: nextUsername,
        passwordHash: nextHash,
      });
    }
    if (data.webhooks) {
      await deps.settings.updateWebhooks(data.webhooks);
    }
    return deps.settings.getPublicSettings();
  });

  app.post('/api/v1/settings/regenerate-api-key', async () => {
    const apiKey = await deps.settings.regenerateApiKey();
    return { apiKey };
  });

  app.post('/api/v1/settings/naming-preview', async (req, reply) => {
    const parsed = namingPreviewSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: parsed.error.flatten() });
    }
    const {
      seriesFolderTemplate,
      chapterFileTemplate,
      seriesTitle,
      year,
      chapterNumber,
      volumeNumber,
      chapterTitle,
    } = parsed.data;
    const folder = renderSeriesFolderName(seriesFolderTemplate, seriesTitle, year);
    const file = renderChapterFileName(chapterFileTemplate, {
      seriesTitle,
      year,
      chapterNumber,
      volumeNumber,
      chapterTitle,
    });
    return {
      folder,
      file,
      fullRelativePath: `${folder}/${file}`,
    };
  });

  app.post('/api/v1/settings/webhooks/test', async (req, reply) => {
    const parsed = webhookConfigSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: parsed.error.flatten() });
    }
    return deps.webhooks.testWebhook(parsed.data);
  });
}
