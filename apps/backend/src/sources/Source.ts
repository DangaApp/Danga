import { IMonitoredManga } from "../providers/schema/monitored";
import { logger } from "../utils/logger";

export abstract class Source {
  private name: string;

  constructor(name: string) {
    this.name = name;
  }

  protected abstract findManga(manga: IMonitoredManga): Promise<ISourceManga>;

  protected abstract getChapter(manga: ISourceManga, chapters: number): Promise<ISourceChapter>;

  protected abstract getVolume(manga: ISourceManga, volumes: number): Promise<ISourceVolume>;

  public async getChapters(manga: ISourceManga, chapters: number[]): Promise<ISourceChapter[]> {
    logger.info(`[${this.name}] Getting chapters for ${manga.mangadexId}`);
    return await Promise.all(chapters.map((chapter) => this.getChapter(manga, chapter)));
  }

  public async getVolumes(manga: ISourceManga, volumes: number[]): Promise<ISourceVolume[]> {
    logger.info(`[${this.name}] Getting volumes for ${manga.mangadexId}`);
    return await Promise.all(volumes.map((volume) => this.getVolume(manga, volume)));
  }

  protected getBestScoringSourceManga(scores: ISourceMangaScore[]): ISourceMangaScore | undefined {
    if (scores.length === 0) {
      return undefined;
    }

    scores.sort((a, b) => b.score - a.score);
    return scores[0];
  }
}

export interface ISourceManga {
  mangadexId: string;
  sourceId: string;
  availableVolumes: number[];
  availableChapters: number[];
}

export interface ISourceMangaScore {
  mangadexId: string;
  sourceId: string;
  score: number;
}

export interface ISourcePage {
  mangadexId: string;
  sourceId: string;
  pageNumber: number;
  imageLink: string;
}

export interface ISourceChapter {
  mangadexId: string;
  sourceId: string;
  chapterNumber: number;
  pages: ISourcePage[];
}

export interface ISourceVolume {
  mangadexId: string;
  sourceId: string;
  volumeNumber: number;
  chapters: ISourceChapter[];
}

export enum SOURCE_MANGA_MATCH_SCORING {
  TITLE = 4,
  AUTHOR = 2,
  GENRE = 1,
}

export const SOURCE_MANGA_MATCH_SCORE_THRESHOLD = 4;
