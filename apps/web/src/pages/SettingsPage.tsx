import { useEffect, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { NAMING_TOKENS, type AuthMode, type SourceProviderId, type WebhookConfigDto } from '@danga/shared';
import { KeyRound, Plus, Save, Send, Trash2 } from 'lucide-react';
import { api } from '../api/client.js';

export function SettingsPage() {
  const queryClient = useQueryClient();
  const [tab, setTab] = useState<'general' | 'media' | 'sources' | 'connections' | 'system'>(
    'general',
  );

  const { data: settings } = useQuery({
    queryKey: ['settings'],
    queryFn: api.getSettings,
  });

  const { data: sysStatus } = useQuery({
    queryKey: ['system-status'],
    queryFn: api.getSystemStatus,
  });

  // Editable states initialized when settings load
  const [authMode, setAuthMode] = useState<AuthMode>('none');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const [seriesFolderTemplate, setSeriesFolderTemplate] = useState('{Series Title}');
  const [chapterFileTemplate, setChapterFileTemplate] = useState(
    '{Series Title} - Ch.{Chapter:000}{ - Chapter Title}',
  );
  const [writeComicInfo, setWriteComicInfo] = useState(true);
  const [saveSeriesCover, setSaveSeriesCover] = useState(true);
  const [namingPreview, setNamingPreview] = useState<string>('');

  const [preferredLanguage, setPreferredLanguage] = useState('en');
  const [syncIntervalMinutes, setSyncIntervalMinutes] = useState(60);
  const [concurrentChapterDownloads, setConcurrentChapterDownloads] = useState(1);
  const [concurrentPageDownloads, setConcurrentPageDownloads] = useState(3);
  const [usePlaywrightFallback, setUsePlaywrightFallback] = useState(true);
  const [sourcePriority, setSourcePriority] = useState<SourceProviderId[]>([
    'weebcentral',
    'mangadex',
  ]);

  const [webhooks, setWebhooks] = useState<WebhookConfigDto[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (!settings) return;
    setAuthMode(settings.auth.mode);
    setUsername(settings.auth.username);
    setSeriesFolderTemplate(settings.naming.seriesFolderTemplate);
    setChapterFileTemplate(settings.naming.chapterFileTemplate);
    setWriteComicInfo(settings.naming.writeComicInfo);
    setSaveSeriesCover(settings.naming.saveSeriesCover);
    setPreferredLanguage(settings.sources.preferredLanguage);
    setSyncIntervalMinutes(settings.sources.syncIntervalMinutes);
    setConcurrentChapterDownloads(settings.sources.concurrentChapterDownloads);
    setConcurrentPageDownloads(settings.sources.concurrentPageDownloads);
    setUsePlaywrightFallback(settings.sources.usePlaywrightFallback);
    setSourcePriority(settings.sources.sourcePriority);
    setWebhooks(settings.webhooks);
  }, [settings]);

  useEffect(() => {
    void api
      .previewNaming({ seriesFolderTemplate, chapterFileTemplate })
      .then((res) => setNamingPreview(res.fullRelativePath))
      .catch(() => undefined);
  }, [seriesFolderTemplate, chapterFileTemplate]);

  const saveMutation = useMutation({
    mutationFn: (payload: Record<string, unknown>) => api.updateSettings(payload),
    onSuccess: () => {
      setFeedback('Settings saved.');
      setPassword('');
      void queryClient.invalidateQueries({ queryKey: ['settings'] });
      void queryClient.invalidateQueries({ queryKey: ['auth-status'] });
    },
    onError: (err) => {
      setFeedback(err instanceof Error ? err.message : 'Save failed');
    },
  });

  const regenKeyMutation = useMutation({
    mutationFn: api.regenerateApiKey,
    onSuccess: () => {
      setFeedback('API key regenerated.');
      void queryClient.invalidateQueries({ queryKey: ['settings'] });
    },
  });

  const testWebhookMutation = useMutation({
    mutationFn: api.testWebhook,
    onSuccess: (res) => {
      setFeedback(`${res.name}: ${res.message}`);
    },
  });

  const addWebhook = () => {
    setWebhooks((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        name: 'Komga Library',
        type: 'komga',
        enabled: true,
        url: 'http://komga:25600',
        apiKey: '',
        libraryId: '',
        onDownload: true,
      },
    ]);
  };

  const tabs = [
    { id: 'general', label: 'General & Auth' },
    { id: 'media', label: 'Media & Naming' },
    { id: 'sources', label: 'Sources & Queue' },
    { id: 'connections', label: 'Connections' },
    { id: 'system', label: 'System Status' },
  ] as const;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-zinc-100">Settings</h1>
        <p className="text-sm text-zinc-400">Configure Danga authentication, naming, sources, and webhooks.</p>
      </div>

      <div className="flex flex-wrap gap-1 rounded-xl border border-zinc-800 bg-zinc-900 p-1">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => {
              setTab(t.id);
              setFeedback(null);
            }}
            className={`rounded-lg px-3.5 py-2 text-xs font-medium transition ${
              tab === t.id ? 'bg-rose-600 text-white' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {feedback && (
        <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-200">
          {feedback}
        </div>
      )}

      {tab === 'general' && (
        <div className="space-y-5 rounded-xl border border-zinc-800 bg-zinc-900 p-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs text-zinc-400">Authentication Mode</label>
              <select
                value={authMode}
                onChange={(e) => setAuthMode(e.target.value as AuthMode)}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100"
              >
                <option value="none">Disabled (No Login)</option>
                <option value="forms">Forms Login + API Key</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs text-zinc-400">API Key</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  readOnly
                  value={settings?.auth.apiKey ?? ''}
                  className="flex-1 rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 font-mono text-xs text-zinc-300"
                />
                <button
                  onClick={() => regenKeyMutation.mutate()}
                  className="flex items-center gap-1 rounded-lg border border-zinc-700 px-3 py-2 text-xs text-zinc-200 hover:bg-zinc-800"
                >
                  <KeyRound className="h-3.5 w-3.5" />
                  Regenerate
                </button>
              </div>
            </div>
          </div>

          {authMode === 'forms' && (
            <div className="grid gap-4 border-t border-zinc-800 pt-4 md:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs text-zinc-400">Username</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-zinc-400">
                  {settings?.auth.hasPassword ? 'New Password (leave blank to keep)' : 'Password'}
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100"
                />
              </div>
            </div>
          )}

          <button
            onClick={() =>
              saveMutation.mutate({
                auth: {
                  mode: authMode,
                  ...(username ? { username } : {}),
                  ...(password ? { password } : {}),
                },
              })
            }
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-rose-600 to-orange-500 px-4 py-2 text-sm font-medium text-white hover:from-rose-500 hover:to-orange-400"
          >
            <Save className="h-4 w-4" />
            Save General Settings
          </button>
        </div>
      )}

      {tab === 'media' && (
        <div className="space-y-5 rounded-xl border border-zinc-800 bg-zinc-900 p-6">
          <div className="space-y-4">
            <div>
              <label className="mb-1 block text-xs text-zinc-400">Series Folder Template</label>
              <input
                type="text"
                value={seriesFolderTemplate}
                onChange={(e) => setSeriesFolderTemplate(e.target.value)}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 font-mono text-sm text-zinc-100"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-zinc-400">Chapter CBZ File Template</label>
              <input
                type="text"
                value={chapterFileTemplate}
                onChange={(e) => setChapterFileTemplate(e.target.value)}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 font-mono text-sm text-zinc-100"
              />
            </div>

            <div className="rounded-lg border border-zinc-800 bg-zinc-950 p-3 text-xs">
              <span className="text-zinc-400">Preview: </span>
              <code className="text-emerald-300">{namingPreview || '...'}</code>
            </div>

            <div className="grid gap-2 text-xs text-zinc-400 sm:grid-cols-2">
              {NAMING_TOKENS.map((t) => (
                <div key={t.token} className="flex justify-between rounded bg-zinc-950/60 px-2.5 py-1.5">
                  <code className="text-rose-300">{t.token}</code>
                  <span>{t.description}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-2 pt-2 text-sm">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={writeComicInfo}
                  onChange={(e) => setWriteComicInfo(e.target.checked)}
                  className="h-4 w-4 accent-rose-500"
                />
                <span className="text-zinc-200">Embed ComicInfo.xml inside CBZ archives</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={saveSeriesCover}
                  onChange={(e) => setSaveSeriesCover(e.target.checked)}
                  className="h-4 w-4 accent-rose-500"
                />
                <span className="text-zinc-200">Save cover.jpg in each series folder</span>
              </label>
            </div>
          </div>

          <button
            onClick={() =>
              saveMutation.mutate({
                naming: {
                  seriesFolderTemplate,
                  chapterFileTemplate,
                  writeComicInfo,
                  saveSeriesCover,
                },
              })
            }
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-rose-600 to-orange-500 px-4 py-2 text-sm font-medium text-white hover:from-rose-500 hover:to-orange-400"
          >
            <Save className="h-4 w-4" />
            Save Media Settings
          </button>
        </div>
      )}

      {tab === 'sources' && (
        <div className="space-y-5 rounded-xl border border-zinc-800 bg-zinc-900 p-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs text-zinc-400">Default Preferred Language</label>
              <input
                type="text"
                value={preferredLanguage}
                onChange={(e) => setPreferredLanguage(e.target.value)}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-zinc-400">Primary Source Preference</label>
              <select
                value={sourcePriority[0] ?? 'weebcentral'}
                onChange={(e) => {
                  const first = e.target.value as SourceProviderId;
                  setSourcePriority(
                    first === 'weebcentral' ? ['weebcentral', 'mangadex'] : ['mangadex', 'weebcentral'],
                  );
                }}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100"
              >
                <option value="weebcentral">WeebCentral first, then MangaDex</option>
                <option value="mangadex">MangaDex first, then WeebCentral</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs text-zinc-400">Sync Interval (minutes)</label>
              <input
                type="number"
                min={5}
                value={syncIntervalMinutes}
                onChange={(e) => setSyncIntervalMinutes(Number(e.target.value))}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-zinc-400">
                Concurrent Chapter Downloads
              </label>
              <input
                type="number"
                min={1}
                max={5}
                value={concurrentChapterDownloads}
                onChange={(e) => setConcurrentChapterDownloads(Number(e.target.value))}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-zinc-400">Concurrent Page Fetches</label>
              <input
                type="number"
                min={1}
                max={10}
                value={concurrentPageDownloads}
                onChange={(e) => setConcurrentPageDownloads(Number(e.target.value))}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100"
              />
            </div>
          </div>

          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={usePlaywrightFallback}
              onChange={(e) => setUsePlaywrightFallback(e.target.checked)}
              className="h-4 w-4 accent-rose-500"
            />
            <span className="text-zinc-200">
              Use Playwright Chromium fallback when scraping protected pages
            </span>
          </label>

          <button
            onClick={() =>
              saveMutation.mutate({
                sources: {
                  preferredLanguage,
                  sourcePriority,
                  syncIntervalMinutes,
                  concurrentChapterDownloads,
                  concurrentPageDownloads,
                  usePlaywrightFallback,
                },
              })
            }
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-rose-600 to-orange-500 px-4 py-2 text-sm font-medium text-white hover:from-rose-500 hover:to-orange-400"
          >
            <Save className="h-4 w-4" />
            Save Source Settings
          </button>
        </div>
      )}

      {tab === 'connections' && (
        <div className="space-y-4 rounded-xl border border-zinc-800 bg-zinc-900 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-zinc-200">Reader Webhooks</h2>
              <p className="text-xs text-zinc-400">
                Notify Komga, Kavita, or a custom endpoint when chapters finish downloading.
              </p>
            </div>
            <button
              onClick={addWebhook}
              className="flex items-center gap-1.5 rounded-lg border border-zinc-700 px-3 py-1.5 text-xs text-zinc-200 hover:bg-zinc-800"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Connection
            </button>
          </div>

          {webhooks.map((wh, idx) => (
            <div
              key={wh.id}
              className="space-y-3 rounded-lg border border-zinc-800 bg-zinc-950 p-4 text-xs"
            >
              <div className="grid gap-3 md:grid-cols-4">
                <input
                  type="text"
                  placeholder="Name"
                  value={wh.name}
                  onChange={(e) =>
                    setWebhooks((prev) =>
                      prev.map((x, i) => (i === idx ? { ...x, name: e.target.value } : x)),
                    )
                  }
                  className="rounded border border-zinc-700 bg-zinc-900 px-2.5 py-1.5 text-zinc-100"
                />
                <select
                  value={wh.type}
                  onChange={(e) =>
                    setWebhooks((prev) =>
                      prev.map((x, i) =>
                        i === idx ? { ...x, type: e.target.value as WebhookConfigDto['type'] } : x,
                      ),
                    )
                  }
                  className="rounded border border-zinc-700 bg-zinc-900 px-2.5 py-1.5 text-zinc-100"
                >
                  <option value="komga">Komga</option>
                  <option value="kavita">Kavita</option>
                  <option value="generic">Generic Webhook</option>
                </select>
                <input
                  type="url"
                  placeholder="http://komga:25600"
                  value={wh.url}
                  onChange={(e) =>
                    setWebhooks((prev) =>
                      prev.map((x, i) => (i === idx ? { ...x, url: e.target.value } : x)),
                    )
                  }
                  className="md:col-span-2 rounded border border-zinc-700 bg-zinc-900 px-2.5 py-1.5 text-zinc-100"
                />
              </div>

              <div className="grid gap-3 md:grid-cols-3">
                <input
                  type="text"
                  placeholder="API Key"
                  value={wh.apiKey ?? ''}
                  onChange={(e) =>
                    setWebhooks((prev) =>
                      prev.map((x, i) => (i === idx ? { ...x, apiKey: e.target.value } : x)),
                    )
                  }
                  className="rounded border border-zinc-700 bg-zinc-900 px-2.5 py-1.5 text-zinc-100"
                />
                <input
                  type="text"
                  placeholder="Library ID (optional for Kavita)"
                  value={wh.libraryId ?? ''}
                  onChange={(e) =>
                    setWebhooks((prev) =>
                      prev.map((x, i) => (i === idx ? { ...x, libraryId: e.target.value } : x)),
                    )
                  }
                  className="rounded border border-zinc-700 bg-zinc-900 px-2.5 py-1.5 text-zinc-100"
                />
                <div className="flex items-center justify-end gap-2">
                  <label className="flex items-center gap-1.5 text-zinc-300">
                    <input
                      type="checkbox"
                      checked={wh.enabled}
                      onChange={(e) =>
                        setWebhooks((prev) =>
                          prev.map((x, i) => (i === idx ? { ...x, enabled: e.target.checked } : x)),
                        )
                      }
                    />
                    Enabled
                  </label>
                  <button
                    onClick={() => testWebhookMutation.mutate(wh)}
                    className="flex items-center gap-1 rounded border border-zinc-700 px-2.5 py-1.5 text-zinc-200 hover:bg-zinc-800"
                  >
                    <Send className="h-3 w-3" />
                    Test
                  </button>
                  <button
                    onClick={() => setWebhooks((prev) => prev.filter((_, i) => i !== idx))}
                    className="rounded border border-red-500/30 p-1.5 text-red-300 hover:bg-red-500/10"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}

          <button
            onClick={() => saveMutation.mutate({ webhooks })}
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-rose-600 to-orange-500 px-4 py-2 text-sm font-medium text-white hover:from-rose-500 hover:to-orange-400"
          >
            <Save className="h-4 w-4" />
            Save Connections
          </button>
        </div>
      )}

      {tab === 'system' && sysStatus && (
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6 text-sm">
          <dl className="grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs text-zinc-400">Version</dt>
              <dd className="font-mono text-zinc-100">{sysStatus.version}</dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-400">Database Dialect</dt>
              <dd className="font-mono text-zinc-100">{sysStatus.dialect}</dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-400">Config Directory</dt>
              <dd className="font-mono text-xs text-zinc-300">{sysStatus.configDir}</dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-400">Library Directory</dt>
              <dd className="font-mono text-xs text-zinc-300">{sysStatus.libraryDir}</dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-400">Playwright Chromium</dt>
              <dd className={sysStatus.playwrightAvailable ? 'text-emerald-400' : 'text-amber-400'}>
                {sysStatus.playwrightAvailable ? 'Installed' : 'Not detected'}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-400">Library Totals</dt>
              <dd className="text-zinc-200">
                {sysStatus.seriesCount} series • {sysStatus.downloadedCount}/{sysStatus.chapterCount}{' '}
                chapters
              </dd>
            </div>
          </dl>
        </div>
      )}
    </div>
  );
}
