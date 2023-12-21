export interface INamingFormatType {
  name: string;
  identifier: string;
  description: string;
}

export interface IFileInfo {
  mangaId?: string;
  mangaTitle?: string;
  chapterTitle?: string;
  chapterNumber?: number;
  author?: string;
  releaseYear?: number;
  formatNotMatched?: boolean;
}
