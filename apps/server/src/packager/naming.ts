import path from 'node:path';
import {
  renderChapterFileName,
  renderSeriesFolderName,
  sanitizePathSegment,
  type NamingContext,
} from '@danga/shared';

export { renderChapterFileName, renderSeriesFolderName, sanitizePathSegment };

export function resolveSafeChapterPath(options: {
  rootFolder: string;
  folderName: string;
  chapterFileTemplate: string;
  context: NamingContext;
}): { seriesDir: string; filePath: string; fileName: string } {
  const safeRoot = path.resolve(options.rootFolder);
  const safeFolder = sanitizePathSegment(options.folderName);
  const seriesDir = path.resolve(safeRoot, safeFolder);
  if (!seriesDir.startsWith(safeRoot + path.sep) && seriesDir !== safeRoot) {
    throw new Error('Invalid series folder path');
  }
  const fileName = renderChapterFileName(options.chapterFileTemplate, options.context);
  const filePath = path.resolve(seriesDir, fileName);
  if (!filePath.startsWith(seriesDir + path.sep)) {
    throw new Error('Invalid chapter file path');
  }
  return { seriesDir, filePath, fileName };
}
