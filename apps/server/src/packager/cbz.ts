import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import archiver from 'archiver';

export interface PageBufferEntry {
  index: number;
  buffer: Buffer;
  contentType?: string;
  url?: string;
}

export function detectImageExtension(buffer: Buffer, contentType?: string, url?: string): string {
  // Magic byte detection first
  if (buffer.length >= 4) {
    if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) return 'jpg';
    if (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    ) {
      return 'png';
    }
    if (buffer[0] === 0x47 && buffer[1] === 0x49 && buffer[2] === 0x46) return 'gif';
    if (
      buffer.length >= 12 &&
      buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buffer.subarray(8, 12).toString('ascii') === 'WEBP'
    ) {
      return 'webp';
    }
    if (
      buffer.length >= 12 &&
      buffer.subarray(4, 8).toString('ascii') === 'ftyp' &&
      buffer.subarray(8, 12).toString('ascii').startsWith('avif')
    ) {
      return 'avif';
    }
  }

  const ct = (contentType ?? '').toLowerCase();
  if (ct.includes('png')) return 'png';
  if (ct.includes('webp')) return 'webp';
  if (ct.includes('gif')) return 'gif';
  if (ct.includes('avif')) return 'avif';
  if (ct.includes('jpeg') || ct.includes('jpg')) return 'jpg';

  if (url) {
    const cleanUrl = url.split('?')[0]?.toLowerCase() ?? '';
    if (cleanUrl.endsWith('.png')) return 'png';
    if (cleanUrl.endsWith('.webp')) return 'webp';
    if (cleanUrl.endsWith('.gif')) return 'gif';
  }
  return 'jpg';
}

export function isLikelyValidImage(buffer: Buffer, contentType?: string): boolean {
  if (buffer.length < 32) return false;
  if (contentType && contentType.toLowerCase().includes('text/html')) {
    return false;
  }
  const head = buffer.subarray(0, 64).toString('utf8').trimStart().toLowerCase();
  if (head.startsWith('<!doctype html') || head.startsWith('<html')) {
    return false;
  }
  return true;
}

export async function writeCbzArchive(options: {
  destinationPath: string;
  pages: PageBufferEntry[];
  comicInfoXml?: string;
}): Promise<{ filePath: string; fileSize: number; pageCount: number }> {
  if (options.pages.length === 0) {
    throw new Error('Cannot create CBZ archive with zero pages');
  }

  await fsp.mkdir(path.dirname(options.destinationPath), { recursive: true });
  const tempPath = `${options.destinationPath}.part`;
  await fsp.rm(tempPath, { force: true });

  const sortedPages = [...options.pages].sort((a, b) => a.index - b.index);
  const padWidth = Math.max(4, String(sortedPages.length).length);

  await new Promise<void>((resolve, reject) => {
    const output = fs.createWriteStream(tempPath);
    const archive = archiver('zip', {
      zlib: { level: 0 }, // Store mode: images are already compressed
    });

    output.on('close', () => resolve());
    output.on('error', (err) => reject(err));
    archive.on('error', (err) => reject(err));

    archive.pipe(output);

    for (let i = 0; i < sortedPages.length; i += 1) {
      const page = sortedPages[i]!;
      const ext = detectImageExtension(page.buffer, page.contentType, page.url);
      const entryName = `${String(i + 1).padStart(padWidth, '0')}.${ext}`;
      archive.append(page.buffer, { name: entryName });
    }

    if (options.comicInfoXml) {
      archive.append(Buffer.from(options.comicInfoXml, 'utf8'), { name: 'ComicInfo.xml' });
    }

    void archive.finalize();
  });

  await fsp.rename(tempPath, options.destinationPath);
  const stat = await fsp.stat(options.destinationPath);

  return {
    filePath: options.destinationPath,
    fileSize: stat.size,
    pageCount: sortedPages.length,
  };
}
