import path from "path";
import _ from "lodash";

import NamingFormatTypes from "./NamingFormatTypes";
import Manga from "../../models/mangas/Manga";
import { NamingFormatIndentifierNotFoundException } from "../../exceptions/GeneralExceptions";
import SettingsDB from "../../providers/settings.database";
import File from "../../models/File";
import { IFileInfo } from "../../interfaces/namingFormatType";
import { Logger } from "../Logger";

function replacePathWithInfo(manga: Manga, chapterTitle: string, chapterNumber: number, fileFormat: string): string {
  const types = NamingFormatTypes.getInstance();
  const identifiers = types.getAllIdentifiers();

  for (let i = 0; i < identifiers.length; i++) {
    const indentifier = identifiers[i];
    let value = getValueFromIdentifer(manga, chapterTitle, chapterNumber, indentifier);
    fileFormat = fileFormat.replace(indentifier, value);
  }
  return fileFormat;
}

function getValueFromIdentifer(manga: Manga, chapterTitle: string, chapterNumber: number, identifier: string): any {
  switch (identifier) {
    case "%ID%":
      return manga.id;
    case "%TITLE%":
      return manga.title;
    case "%CHAPTER_TITLE%":
      return chapterTitle;
    case "%CHAPTER_NUM%":
      return chapterNumber;
    case "%AUTHOR%":
      let authorName = manga.details.authors.split(" ");
      return authorName[authorName.length - 1];
    case "%YEAR%":
      return manga.details.releaseDate;
    default:
      throw new NamingFormatIndentifierNotFoundException(identifier);
  }
}

export function retrieveAndReplaceDir(manga: Manga, chapterTitle: string, chapterNumber: number) {
  const db = SettingsDB.getInstance();
  const dirFormat = db.getDirectorySaveFormat();

  return replacePathWithInfo(manga, chapterTitle, chapterNumber, dirFormat);
}

export function retrieveAndReplaceFile(manga: Manga, chapterTitle: string, chapterNumber: number) {
  const db = SettingsDB.getInstance();
  const fileFormat = db.getFileSaveFormat();

  return replacePathWithInfo(manga, chapterTitle, chapterNumber, fileFormat);
}

export function pathToInfo(file: File): IFileInfo | undefined {
  let info: IFileInfo = {};

  const db = SettingsDB.getInstance();

  const dirFormat = db.getDirectorySaveFormat();
  const fileFormat = db.getFileSaveFormat();

  const dirFormatPaths = _.pull(dirFormat.split("/"), "");
  dirFormatPaths.push(fileFormat);

  const fullFilePath = path.join(file.path, file.fileName);
  const filePaths = _.pull(fullFilePath.split("/"), "");

  if (filePaths.length != dirFormatPaths.length) {
    Logger.error("The expected path and the actual path are not the same length");
    return undefined;
  }

  for (let i = 0; i < dirFormatPaths.length; i++) {
    const dirFormatPath = dirFormatPaths[i];
    let filePath = filePaths[i];

    // If its the file remove the extension
    if (i == filePaths.length - 1) {
      filePath = filePath.replace(/\.[a-z0-9]+$/, "");
    }

    const ids = getAllIdentifiers(dirFormatPath);

    const dirIdRegex = createRegex(dirFormatPath);
    let matches = filePath.match(dirIdRegex);
    if (matches) {
      for (let j = 1; j < matches.length; j++) {
        let match = matches[j];
        let id = ids[j - 1];

        switch (id) {
          case "%ID%":
            info.mangaId = match;
            break;
          case "%TITLE%":
            info.mangaTitle = match;
            break;
          case "%CHAPTER_TITLE%":
            info.chapterTitle = match;
            let num = match.match(/[0-9]+$/);
            info.chapterNumber = num ? parseInt(num[0].toString()) : undefined;
            break;
          case "%CHAPTER_NUM%":
            info.chapterNumber = parseInt(match);
            break;
          case "%AUTHOR%":
            info.author = match;
            break;
          case "%YEAR%":
            info.releaseYear = parseInt(match);
            break;
          default:
            throw new NamingFormatIndentifierNotFoundException(id);
        }
      }
    }
  }
  return info;
}

function createRegex(format: string): string {
  const identifierRegex = /%[A-Z_]+%/g;
  const replaceRegex = "([A-Za-z0-9-_ ]+)";
  return format.replace(identifierRegex, replaceRegex);
}

function getAllIdentifiers(format: string): Array<string> {
  const ids: Array<string> = [];
  const identifierRegex = /%[A-Z_]+%/g;
  let matches = format.match(identifierRegex);
  if (matches) {
    for (let i = 0; i < matches.length; i++) {
      ids.push(matches[i].toString());
    }
  }
  return ids;
}
