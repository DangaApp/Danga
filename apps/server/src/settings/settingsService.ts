import crypto from 'node:crypto';
import type {
  AppSettingsDto,
  AuthMode,
  NamingSettingsDto,
  SourcesSettingsDto,
  WebhookConfigDto,
} from '@danga/shared';
import type { AppConfig } from '../config.js';
import type { Repositories } from '../db/repositories.js';

export interface AuthInternalSettings {
  mode: AuthMode;
  username: string;
  passwordHash: string;
  apiKey: string;
  sessionSecret: string;
}

const DEFAULT_NAMING: NamingSettingsDto = {
  seriesFolderTemplate: '{Series Title}',
  chapterFileTemplate: '{Series Title} - Ch.{Chapter:000}{ - Chapter Title}',
  writeComicInfo: true,
  saveSeriesCover: true,
};

const DEFAULT_SOURCES: SourcesSettingsDto = {
  preferredLanguage: 'en',
  sourcePriority: ['weebcentral', 'mangadex'],
  enabledSources: ['weebcentral', 'mangadex'],
  syncIntervalMinutes: 60,
  concurrentChapterDownloads: 1,
  concurrentPageDownloads: 3,
  usePlaywrightFallback: true,
};

export class SettingsService {
  private namingCache: NamingSettingsDto | null = null;
  private sourcesCache: SourcesSettingsDto | null = null;
  private authCache: AuthInternalSettings | null = null;
  private webhooksCache: WebhookConfigDto[] | null = null;

  constructor(
    private readonly repos: Repositories,
    private readonly config: AppConfig,
  ) {}

  async init(): Promise<void> {
    await this.getNaming();
    await this.getSources();
    await this.getAuthInternal();
    await this.getWebhooks();
  }

  resetCache(): void {
    this.namingCache = null;
    this.sourcesCache = null;
    this.authCache = null;
    this.webhooksCache = null;
  }

  private async readJson<T>(key: string, fallback: T): Promise<T> {
    const raw = await this.repos.settings.get(key);
    if (!raw) {
      await this.repos.settings.set(key, JSON.stringify(fallback), new Date().toISOString());
      return structuredClone(fallback);
    }
    try {
      return { ...fallback, ...(JSON.parse(raw) as Partial<T>) };
    } catch {
      return structuredClone(fallback);
    }
  }

  async getNaming(): Promise<NamingSettingsDto> {
    if (!this.namingCache) {
      this.namingCache = await this.readJson<NamingSettingsDto>('naming', DEFAULT_NAMING);
    }
    return structuredClone(this.namingCache);
  }

  async updateNaming(patch: Partial<NamingSettingsDto>): Promise<NamingSettingsDto> {
    const current = await this.getNaming();
    const next: NamingSettingsDto = { ...current, ...patch };
    await this.repos.settings.set('naming', JSON.stringify(next), new Date().toISOString());
    this.namingCache = next;
    return structuredClone(next);
  }

  async getSources(): Promise<SourcesSettingsDto> {
    if (!this.sourcesCache) {
      this.sourcesCache = await this.readJson<SourcesSettingsDto>('sources', DEFAULT_SOURCES);
    }
    return structuredClone(this.sourcesCache);
  }

  getCachedUsePlaywrightFallback(): boolean {
    return this.sourcesCache?.usePlaywrightFallback ?? true;
  }

  async updateSources(patch: Partial<SourcesSettingsDto>): Promise<SourcesSettingsDto> {
    const current = await this.getSources();
    const next: SourcesSettingsDto = { ...current, ...patch };
    await this.repos.settings.set('sources', JSON.stringify(next), new Date().toISOString());
    this.sourcesCache = next;
    return structuredClone(next);
  }

  async getAuthInternal(): Promise<AuthInternalSettings> {
    if (!this.authCache) {
      const raw = await this.repos.settings.get('auth');
      if (!raw) {
        const initial: AuthInternalSettings = {
          mode: this.config.authModeOverride ?? 'none',
          username: '',
          passwordHash: '',
          apiKey: crypto.randomBytes(24).toString('hex'),
          sessionSecret: crypto.randomBytes(32).toString('hex'),
        };
        await this.repos.settings.set('auth', JSON.stringify(initial), new Date().toISOString());
        this.authCache = initial;
      } else {
        const parsed = JSON.parse(raw) as Partial<AuthInternalSettings>;
        const hydrated: AuthInternalSettings = {
          mode: this.config.authModeOverride ?? parsed.mode ?? 'none',
          username: parsed.username ?? '',
          passwordHash: parsed.passwordHash ?? '',
          apiKey: parsed.apiKey || crypto.randomBytes(24).toString('hex'),
          sessionSecret: parsed.sessionSecret || crypto.randomBytes(32).toString('hex'),
        };
        this.authCache = hydrated;
      }
    }
    if (this.config.authModeOverride) {
      return { ...this.authCache, mode: this.config.authModeOverride };
    }
    return { ...this.authCache };
  }

  async updateAuthInternal(patch: Partial<AuthInternalSettings>): Promise<AuthInternalSettings> {
    const current = await this.getAuthInternal();
    const next: AuthInternalSettings = { ...current, ...patch };
    await this.repos.settings.set('auth', JSON.stringify(next), new Date().toISOString());
    this.authCache = next;
    return { ...next };
  }

  async regenerateApiKey(): Promise<string> {
    const apiKey = crypto.randomBytes(24).toString('hex');
    await this.updateAuthInternal({ apiKey });
    return apiKey;
  }

  async getWebhooks(): Promise<WebhookConfigDto[]> {
    if (!this.webhooksCache) {
      const raw = await this.repos.settings.get('webhooks');
      if (!raw) {
        await this.repos.settings.set('webhooks', '[]', new Date().toISOString());
        this.webhooksCache = [];
      } else {
        try {
          const parsed: unknown = JSON.parse(raw);
          this.webhooksCache = Array.isArray(parsed) ? (parsed as WebhookConfigDto[]) : [];
        } catch {
          this.webhooksCache = [];
        }
      }
    }
    return structuredClone(this.webhooksCache);
  }

  async updateWebhooks(webhooks: WebhookConfigDto[]): Promise<WebhookConfigDto[]> {
    await this.repos.settings.set('webhooks', JSON.stringify(webhooks), new Date().toISOString());
    this.webhooksCache = structuredClone(webhooks);
    return structuredClone(webhooks);
  }

  async getPublicSettings(): Promise<AppSettingsDto> {
    const [naming, sources, auth, webhooks] = await Promise.all([
      this.getNaming(),
      this.getSources(),
      this.getAuthInternal(),
      this.getWebhooks(),
    ]);
    return {
      naming,
      sources,
      auth: {
        mode: auth.mode,
        username: auth.username,
        hasPassword: Boolean(auth.passwordHash),
        apiKey: auth.apiKey,
      },
      webhooks,
    };
  }
}
