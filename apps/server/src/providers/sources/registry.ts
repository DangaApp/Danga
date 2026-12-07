import type { SourceProviderId, SourceSearchResultDto } from '@danga/shared';
import type { MangaSourceProvider } from './types.js';

export function normalizeTitleForMatch(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function scoreTitleSimilarity(a: string, b: string): number {
  const normA = normalizeTitleForMatch(a);
  const normB = normalizeTitleForMatch(b);
  if (!normA || !normB) return 0;
  if (normA === normB) return 1;

  const wordsA = new Set(normA.split(' '));
  const wordsB = new Set(normB.split(' '));
  let intersection = 0;
  for (const w of wordsA) {
    if (wordsB.has(w)) intersection += 1;
  }
  const union = new Set([...wordsA, ...wordsB]).size;
  return union > 0 ? intersection / union : 0;
}

export class SourceRegistry {
  private readonly providers = new Map<SourceProviderId, MangaSourceProvider>();

  register(provider: MangaSourceProvider): void {
    this.providers.set(provider.id, provider);
  }

  get(id: SourceProviderId): MangaSourceProvider | undefined {
    return this.providers.get(id);
  }

  list(): Array<{ id: SourceProviderId; displayName: string; supportsSearch: boolean }> {
    return Array.from(this.providers.values()).map((p) => ({
      id: p.id,
      displayName: p.displayName,
      supportsSearch: p.supportsSearch,
    }));
  }

  async findBestMatch(
    providerId: SourceProviderId,
    titles: string[],
  ): Promise<SourceSearchResultDto | null> {
    const provider = this.providers.get(providerId);
    if (!provider || titles.length === 0) return null;

    const primary = titles[0]!;
    try {
      const results = await provider.searchSeries(primary);
      let best: { item: SourceSearchResultDto; score: number } | null = null;
      for (const item of results) {
        for (const candidateTitle of titles) {
          const score = scoreTitleSimilarity(candidateTitle, item.title);
          if (!best || score > best.score) {
            best = { item, score };
          }
        }
      }
      if (best && best.score >= 0.75) {
        return best.item;
      }
      return null;
    } catch {
      return null;
    }
  }
}
