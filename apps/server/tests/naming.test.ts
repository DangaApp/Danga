import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  renderChapterFileName,
  renderSeriesFolderName,
  sanitizePathSegment,
} from '@danga/shared';
import { resolveSafeChapterPath } from '../src/packager/naming.js';

describe('naming', () => {
  it('sanitizes invalid filesystem characters', () => {
    expect(sanitizePathSegment('Re:Zero / Starting: Life?')).toBe('ReZero Starting Life');
    expect(sanitizePathSegment('..')).toBe('Untitled');
    expect(sanitizePathSegment('Trailing dots...')).toBe('Trailing dots');
  });

  it('renders series folder name with optional year', () => {
    expect(renderSeriesFolderName('{Series Title} ({Year})', 'Chainsaw Man', 2018)).toBe(
      'Chainsaw Man (2018)',
    );
    expect(renderSeriesFolderName('{Series Title} ({Year})', 'Chainsaw Man', null)).toBe(
      'Chainsaw Man',
    );
  });

  it('renders zero-padded integer and decimal chapters with optional title', () => {
    expect(
      renderChapterFileName('{Series Title} - Ch.{Chapter:000}{ - Chapter Title}', {
        seriesTitle: 'Dandadan',
        chapterNumber: '5',
        chapterTitle: 'Like, Where Are Your Balls?',
      }),
    ).toBe('Dandadan - Ch.005 - Like, Where Are Your Balls.cbz');

    expect(
      renderChapterFileName('{Series Title} - Ch.{Chapter:000}{ - Chapter Title}', {
        seriesTitle: 'Dandadan',
        chapterNumber: '12.5',
        chapterTitle: null,
      }),
    ).toBe('Dandadan - Ch.012.5.cbz');
  });

  it('prevents path traversal outside library root', () => {
    const res = resolveSafeChapterPath({
      rootFolder: '/tmp/danga-lib',
      folderName: '../../etc',
      chapterFileTemplate: '{Series Title} - Ch.{Chapter:000}',
      context: { seriesTitle: 'Test', chapterNumber: '1' },
    });
    expect(res.seriesDir.startsWith(path.resolve('/tmp/danga-lib'))).toBe(true);
    expect(res.filePath.startsWith(res.seriesDir)).toBe(true);
  });
});
