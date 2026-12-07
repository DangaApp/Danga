import type { ChapterDto, SeriesDto, WebhookConfigDto } from '@danga/shared';

export interface WebhookResult {
  webhookId: string;
  name: string;
  ok: boolean;
  statusCode?: number;
  message: string;
}

function trimTrailingSlash(url: string): string {
  return url.replace(/\/+$/, '');
}

export class WebhookService {
  constructor(private readonly fetchFn: typeof fetch = fetch) {}

  async triggerDownloadWebhooks(
    webhooks: WebhookConfigDto[],
    series: SeriesDto,
    chapter: ChapterDto,
  ): Promise<WebhookResult[]> {
    const active = webhooks.filter((w) => w.enabled && w.onDownload);
    const results: WebhookResult[] = [];
    for (const wh of active) {
      results.push(await this.sendOne(wh, { event: 'chapter.downloaded', series, chapter }));
    }
    return results;
  }

  async testWebhook(webhook: WebhookConfigDto): Promise<WebhookResult> {
    return this.sendOne(webhook, { event: 'test', timestamp: new Date().toISOString() });
  }

  private async sendOne(
    webhook: WebhookConfigDto,
    payload: Record<string, unknown>,
  ): Promise<WebhookResult> {
    const baseUrl = trimTrailingSlash(webhook.url);
    try {
      if (webhook.type === 'komga') {
        if (!webhook.libraryId) {
          return {
            webhookId: webhook.id,
            name: webhook.name,
            ok: false,
            message: 'Komga webhook requires a libraryId',
          };
        }
        const headers: Record<string, string> = {};
        if (webhook.apiKey) {
          headers['X-API-Key'] = webhook.apiKey;
        } else if (webhook.username && webhook.password) {
          const basic = Buffer.from(`${webhook.username}:${webhook.password}`).toString('base64');
          headers.Authorization = `Basic ${basic}`;
        }
        const res = await this.fetchFn(
          `${baseUrl}/api/v1/libraries/${encodeURIComponent(webhook.libraryId)}/scan`,
          {
            method: 'POST',
            headers,
            signal: AbortSignal.timeout(15_000),
          },
        );
        return {
          webhookId: webhook.id,
          name: webhook.name,
          ok: res.ok,
          statusCode: res.status,
          message: res.ok ? 'Komga library scan triggered' : `Komga returned HTTP ${res.status}`,
        };
      }

      if (webhook.type === 'kavita') {
        if (!webhook.apiKey) {
          return {
            webhookId: webhook.id,
            name: webhook.name,
            ok: false,
            message: 'Kavita webhook requires an apiKey',
          };
        }
        const authRes = await this.fetchFn(
          `${baseUrl}/api/Plugin/authenticate?apiKey=${encodeURIComponent(webhook.apiKey)}&pluginName=Danga`,
          { method: 'POST', signal: AbortSignal.timeout(15_000) },
        );
        if (!authRes.ok) {
          return {
            webhookId: webhook.id,
            name: webhook.name,
            ok: false,
            statusCode: authRes.status,
            message: `Kavita plugin auth failed (HTTP ${authRes.status})`,
          };
        }
        const authJson = (await authRes.json()) as { token?: string };
        if (!authJson.token) {
          return {
            webhookId: webhook.id,
            name: webhook.name,
            ok: false,
            message: 'Kavita auth response missing token',
          };
        }

        const scanUrl = webhook.libraryId
          ? `${baseUrl}/api/Library/scan?libraryId=${encodeURIComponent(webhook.libraryId)}`
          : `${baseUrl}/api/Library/scan-all`;
        const scanRes = await this.fetchFn(scanUrl, {
          method: 'POST',
          headers: { Authorization: `Bearer ${authJson.token}` },
          signal: AbortSignal.timeout(15_000),
        });
        return {
          webhookId: webhook.id,
          name: webhook.name,
          ok: scanRes.ok,
          statusCode: scanRes.status,
          message: scanRes.ok ? 'Kavita library scan triggered' : `Kavita returned HTTP ${scanRes.status}`,
        };
      }

      // Generic JSON webhook
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (webhook.apiKey) {
        headers['X-API-Key'] = webhook.apiKey;
      }
      const res = await this.fetchFn(baseUrl, {
        method: 'POST',
        headers,
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(15_000),
      });
      return {
        webhookId: webhook.id,
        name: webhook.name,
        ok: res.ok,
        statusCode: res.status,
        message: res.ok ? 'Webhook delivered' : `Webhook returned HTTP ${res.status}`,
      };
    } catch (err) {
      return {
        webhookId: webhook.id,
        name: webhook.name,
        ok: false,
        message: err instanceof Error ? err.message : String(err),
      };
    }
  }
}
