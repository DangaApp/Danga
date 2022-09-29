import path from "path";

import NamingFormatTypes from "./NamingFormatTypes";
import Manga from "../../models/mangas/Manga";
import { NamingFormatIndentifierNotFoundException } from "../../exceptions/GeneralExceptions";
import SettingsDB from "../../providers/settings.database";
import File from "../../models/File";
import { IFileInfo } from "../../interfaces/namingFormatType";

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
    case "%Title%":
      return manga.title;
    case "%CHAPTER_TITLE":
      return chapterTitle;
    case "%CHAPTER_NUM":
      return chapterNumber;
    case "%AUTHOR":
      let authorName = manga.details.authors[0].split(" ");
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

export function pathToInfo(file: File): IFileInfo {
  let info: IFileInfo = {};

  const db = SettingsDB.getInstance();

  const dirFormat = db.getDirectorySaveFormat();
  const fileFormat = db.getFileSaveFormat();

  const dirFormatPaths = dirFormat.split("/");

  const fullFilePath = path.join(file.path, file.fileName);
  const filePaths = fullFilePath.split("/");

  return info;
}
