import MFA from "mangadex-full-api";
import { getSetting } from "../database/Settings.database";

export class PathFormatter {
  public static async getSavePath(chapterInfo: MFA.Chapter): Promise<string> {
    const manga = await chapterInfo.manga.resolve();
    const info: ISaveFormatInfo = {
      manga: manga,
      chapter: chapterInfo,
      author: await manga.authors[0].resolve(),
    };

    return PathFormatter.replacePlaceholders(await getSetting("savePathFormat"), info);
  }

  private static replacePlaceholders(format: string, info: ISaveFormatInfo): string {
    format = PathFormatter.replace(format, "chapterTitle", info.chapter.title);
    format = PathFormatter.replace(format, "mangaTitle", info.manga.title.localString);
    format = PathFormatter.replace(format, "author", info.author.name);
    format = PathFormatter.replace(format, "volumeNumber", info.chapter.volume);
    format = PathFormatter.replace(format, "chapterNumber", info.chapter.chapter);
    format = PathFormatter.replace(format, "numberOfPages", info.chapter.pages);
    format = PathFormatter.replace(format, "chapterId", info.chapter.id);
    format = PathFormatter.replace(format, "originalLang", info.manga.originalLanguage);
    format = PathFormatter.replace(format, "publicationDemographic", info.manga.publicationDemographic);
    format = PathFormatter.replace(format, "year", info.manga.year);
    format = PathFormatter.replace(format, "contentRating", info.manga.contentRating);
    return format;
  }

  private static replace(format: string, placeholder: SaveFormatPlaceholder, value: string | number | null): string {
    if (!value) {
      value = "VALUE_NOT_FOUND";
    } else if (typeof value === "number") {
      value = value.toString();
    }
    return format.replaceAll(`{${placeholder}}`, value);
  }
}

export interface ISaveFormatInfo {
  chapter: MFA.Chapter;
  manga: MFA.Manga;
  author: MFA.Author;
}

export type SaveFormatPlaceholder =
  | "chapterTitle"
  | "mangaTitle"
  | "author"
  | "volumeNumber"
  | "chapterNumber"
  | "numberOfPages"
  | "chapterId"
  | "originalLang"
  | "publicationDemographic"
  | "year"
  | "contentRating";
