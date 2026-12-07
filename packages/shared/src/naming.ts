export interface NamingContext {
  seriesTitle: string;
  year?: number | null;
  chapterNumber: string;
  volumeNumber?: string | null;
  chapterTitle?: string | null;
}

export const NAMING_TOKENS = [
  { token: '{Series Title}', description: 'Canonical series title' },
  { token: '{Year}', description: 'Release year (if available)' },
  { token: '{Chapter}', description: 'Raw chapter number (e.g. 12 or 12.5)' },
  { token: '{Chapter:000}', description: 'Zero-padded chapter integer (e.g. 012 or 012.5)' },
  { token: '{Volume}', description: 'Volume number (if available)' },
  { token: '{Volume:00}', description: 'Zero-padded volume number (e.g. 02)' },
  { token: '{Chapter Title}', description: 'Chapter title (if available)' },
  { token: '{ - Chapter Title}', description: 'Chapter title prefixed with " - " when present' },
] as const;

const INVALID_FILENAME_CHARS = /[<>:"/\\|?*\x00-\x1f]/g;

export function sanitizePathSegment(input: string): string {
  const cleaned = input
    .replace(INVALID_FILENAME_CHARS, '')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\.+$/, '');
  if (!cleaned || cleaned === '.' || cleaned === '..') {
    return 'Untitled';
  }
  return cleaned;
}

export function formatZeroPaddedNumber(raw: string, width: number): string {
  const trimmed = raw.trim();
  const match = /^(\d+)(\.\d+)?(.*)$/.exec(trimmed);
  if (!match) {
    return trimmed;
  }
  const intPart = (match[1] ?? '').padStart(width, '0');
  const fracPart = match[2] ?? '';
  const suffix = match[3] ?? '';
  return `${intPart}${fracPart}${suffix}`;
}

export function renderSeriesFolderName(template: string, seriesTitle: string, year?: number | null): string {
  let out = template
    .replace(/\{Series Title\}/gi, seriesTitle)
    .replace(/\{Year\}/gi, year ? String(year) : '');
  out = out.replace(/\(\s*\)/g, '').replace(/\[\s*\]/g, '').replace(/\s{2,}/g, ' ').trim();
  return sanitizePathSegment(out);
}

export function renderChapterFileStem(template: string, ctx: NamingContext): string {
  const chapterTitle = ctx.chapterTitle?.trim() ?? '';
  const volume = ctx.volumeNumber?.trim() ?? '';
  const year = ctx.year ? String(ctx.year) : '';

  let out = template;

  // Conditional prefix token: { - Chapter Title} or { - Volume}
  out = out.replace(/\{\s*-\s*Chapter Title\s*\}/gi, chapterTitle ? ` - ${chapterTitle}` : '');
  out = out.replace(/\{Chapter Title\}/gi, chapterTitle);
  out = out.replace(/\{Series Title\}/gi, ctx.seriesTitle);
  out = out.replace(/\{Year\}/gi, year);

  // Zero-padded chapter: {Chapter:000}
  out = out.replace(/\{Chapter:(0+)\}/gi, (_m, zeros: string) =>
    formatZeroPaddedNumber(ctx.chapterNumber, zeros.length),
  );
  out = out.replace(/\{Chapter\}/gi, ctx.chapterNumber);

  // Zero-padded volume: {Volume:00}
  out = out.replace(/\{Volume:(0+)\}/gi, (_m, zeros: string) =>
    volume ? formatZeroPaddedNumber(volume, zeros.length) : '',
  );
  out = out.replace(/\{Volume\}/gi, volume);

  // Clean up dangling separators or empty parens
  out = out
    .replace(/\(\s*\)/g, '')
    .replace(/\[\s*\]/g, '')
    .replace(/\s+-\s*$/, '')
    .replace(/\s{2,}/g, ' ')
    .trim();

  return sanitizePathSegment(out);
}

export function renderChapterFileName(template: string, ctx: NamingContext): string {
  const stem = renderChapterFileStem(template, ctx);
  return stem.toLowerCase().endsWith('.cbz') ? stem : `${stem}.cbz`;
}
