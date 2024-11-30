import { IMonitoredManga } from "../database/schema/monitored";
import { logger } from "../utils/logger";

export abstract class Source {
  private name: string;

  constructor(name: string) {
    this.name = name;
  }

  public abstract findMangaAvailibiliy(manga: IMonitoredManga): Promise<ISourceMangaAvailability | null>;

  protected abstract getChapter(manga: ISourceMangaAvailability, chapter: number): Promise<ISourceChapter>;

  protected abstract getVolume(manga: ISourceMangaAvailability, volume: number): Promise<ISourceVolume>;

  public async getChapters(manga: ISourceMangaAvailability, chapters: number[]): Promise<ISourceChapter[]> {
    logger.info(`[${this.name}] Getting chapters for ${manga.mangadexId}`);
    return await Promise.all(chapters.map((chapter) => this.getChapter(manga, chapter)));
  }

  public async getVolumes(manga: ISourceMangaAvailability, volumes: number[]): Promise<ISourceVolume[]> {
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

  public getSourceName(): string {
    return this.name;
  }
}

export interface ISourceMangaAvailability {
  mangadexId: string;
  sourceId: string;
  source: string;
  availableVolumes: number[];
  availableChapters: number[];
}

export interface ISourceMangaScore {
  mangadexId: string;
  sourceId: string;
  source: string;
  score: number;
}

export interface ISourceManga {
  mangadexId: string;
  sourceId: string;
  source: string;
  volumes: ISourceVolume[];
}

export interface ISourceVolume {
  mangadexId: string;
  sourceId: string;
  source: string;
  volumeNumber: number;
  chapters: ISourceChapter[];
}

export interface ISourceChapter {
  mangadexId: string;
  mangadexChapterId: string;
  sourceMangaId: string;
  sourceChapterId: string;
  source: string;
  volumeNumber: number;
  chapterNumber: number;
  pages: ISourcePage[];
}

export interface ISourcePage {
  mangadexId: string;
  mangadexChapterId: string;
  sourceId: string;
  sourceChapterId: string;
  source: string;
  volumeNumber: number;
  chapterNumber: number;
  pageNumber: number;
  imageLink: string;
  lowBandwidthImageLink: string;
}

export enum SOURCE_MANGA_MATCH_SCORING {
  TITLE = 4,
  AUTHOR = 2,
  GENRE = 1,
}

export const SOURCE_MANGA_MATCH_SCORE_THRESHOLD = 4;
