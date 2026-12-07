import { z } from 'zod';

export const seriesStatusSchema = z.enum([
  'ongoing',
  'completed',
  'hiatus',
  'cancelled',
  'unknown',
]);

export const monitorModeSchema = z.enum(['all', 'future', 'missing', 'none']);

export const sourceProviderSchema = z.enum(['weebcentral', 'mangadex']);

export const authModeSchema = z.enum(['none', 'forms']);

export const webhookTypeSchema = z.enum(['komga', 'kavita', 'generic']);

export const addSeriesSchema = z.object({
  mangadexId: z.string().min(1),
  monitored: z.boolean().optional().default(true),
  monitorMode: monitorModeSchema.optional().default('all'),
  preferredLanguage: z.string().min(2).max(10).optional().default('en'),
  preferredSource: sourceProviderSchema.nullable().optional().default(null),
  rootFolder: z.string().min(1).optional(),
  folderName: z.string().min(1).optional(),
  downloadMissingOnAdd: z.boolean().optional().default(false),
});

export const updateSeriesSchema = z.object({
  monitored: z.boolean().optional(),
  monitorMode: monitorModeSchema.optional(),
  preferredLanguage: z.string().min(2).max(10).optional(),
  preferredSource: sourceProviderSchema.nullable().optional(),
  folderName: z.string().min(1).optional(),
});

export const linkSourceSchema = z.object({
  provider: sourceProviderSchema,
  externalId: z.string().min(1),
  externalUrl: z.string().url(),
  title: z.string().min(1),
  priority: z.number().int().min(0).max(100).optional(),
  enabled: z.boolean().optional().default(true),
});

export const updateChapterSchema = z.object({
  monitored: z.boolean().optional(),
  status: z.enum(['missing', 'skipped']).optional(),
});

export const webhookConfigSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1).max(100),
  type: webhookTypeSchema,
  enabled: z.boolean(),
  url: z.string().url(),
  apiKey: z.string().optional(),
  username: z.string().optional(),
  password: z.string().optional(),
  libraryId: z.string().optional(),
  onDownload: z.boolean().default(true),
});

export const updateSettingsSchema = z.object({
  naming: z
    .object({
      seriesFolderTemplate: z.string().min(1).max(200).optional(),
      chapterFileTemplate: z.string().min(1).max(200).optional(),
      writeComicInfo: z.boolean().optional(),
      saveSeriesCover: z.boolean().optional(),
    })
    .optional(),
  sources: z
    .object({
      preferredLanguage: z.string().min(2).max(10).optional(),
      sourcePriority: z.array(sourceProviderSchema).min(1).optional(),
      enabledSources: z.array(sourceProviderSchema).optional(),
      syncIntervalMinutes: z.number().int().min(5).max(10080).optional(),
      concurrentChapterDownloads: z.number().int().min(1).max(5).optional(),
      concurrentPageDownloads: z.number().int().min(1).max(10).optional(),
      usePlaywrightFallback: z.boolean().optional(),
    })
    .optional(),
  auth: z
    .object({
      mode: authModeSchema.optional(),
      username: z.string().min(1).max(64).optional(),
      password: z.string().min(4).max(200).optional(),
    })
    .optional(),
  webhooks: z.array(webhookConfigSchema).optional(),
});

export const namingPreviewSchema = z.object({
  seriesFolderTemplate: z.string().min(1).max(200),
  chapterFileTemplate: z.string().min(1).max(200),
  seriesTitle: z.string().optional().default('Chainsaw Man'),
  year: z.number().int().nullable().optional().default(2018),
  chapterNumber: z.string().optional().default('12.5'),
  volumeNumber: z.string().nullable().optional().default('2'),
  chapterTitle: z.string().nullable().optional().default('The Gun Devil'),
});

export const authCredentialsSchema = z.object({
  username: z.string().min(1).max(64),
  password: z.string().min(4).max(200),
});
