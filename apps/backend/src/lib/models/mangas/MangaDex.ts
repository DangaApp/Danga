import { Manga, Author, Cover } from "mangadex-full-api";
import NetworkImage from "../NetworkImage";

import {
  IMangaDexTitle,
  IMangaDexAuthor,
  IMangaDexCover,
  IMangaDexTag,
  IMangaDexLocalizedString,
  IMangaDexSearchResults,
  MangaDexContentRating,
  MangaDexPublicationDemographic,
  MangaDexStatus,
} from "../../interfaces/mangaDex";
import Sleep from "../../utils/Sleep";

export class MangaDexTitle implements IMangaDexTitle {
  private ready: boolean;
  id: string;
  title: string;
  altTitles: Array<string>;
  authors: Array<MangaDexAuthor>;
  artists: Array<MangaDexAuthor>;
  contentRating: MangaDexContentRating;
  createdAt: Date;
  description: string;
  isLocked: boolean;
  lastChapter: string;
  lastVolume: string;
  localizedAltTitles: Array<MangaDexLocalizedString>;
  localizedDescription: MangaDexLocalizedString;
  localizedTitle: MangaDexLocalizedString;
  mainCover: MangaDexCover | undefined; // Set in the init method
  originalLanguage: string;
  publicationDemographic: MangaDexPublicationDemographic;
  state: string;
  status: MangaDexStatus;
  tags: Array<MangaDexTag>;
  updatedAt: Date;
  version: number;
  year: number;

  constructor(m: Manga) {
    this.ready = false;

    this.id = m.id;
    this.title = m.title;

    this.altTitles = m.altTitles;

    this.authors = [];
    m.authors.forEach(async (author) => {
      const a = await Author.get(author.id);
      this.authors.push(new MangaDexAuthor(a));
    });

    this.artists = [];
    m.artists.map(async (artist) => {
      const a = await Author.get(artist.id);
      this.artists.push(new MangaDexAuthor(a));
    });

    this.contentRating = m.contentRating;
    this.createdAt = m.createdAt;
    this.description = m.description;
    this.isLocked = m.isLocked;
    this.lastChapter = m.lastChapter;
    this.lastVolume = m.lastVolume;

    this.localizedAltTitles = m.localizedAltTitles.map((val) => new MangaDexLocalizedString(val));
    this.localizedDescription = new MangaDexLocalizedString(m.localizedDescription);
    this.localizedTitle = new MangaDexLocalizedString(m.localizedTitle);

    this.originalLanguage = m.originalLanguage;
    this.publicationDemographic = m.publicationDemographic;
    this.state = m.state;
    this.status = m.status;

    this.tags = m.tags.map((val) => new MangaDexTag(val));
    this.updatedAt = m.updatedAt;
    this.version = m.version;
    this.year = m.year;

    this.init(m);
  }

  private async init(m: Manga) {
    this.mainCover = new MangaDexCover(await Cover.get(m.mainCover.id));
    this.ready = true;
  }

  isReady(): boolean {
    return this.ready;
  }

  waitUnitReady(): Promise<void> {
    return new Promise<void>(async (resolve) => {
      while (!this.ready) {
        await Sleep.sleepMilliSec(500);
      }
      resolve();
    });
  }
}

export class MangaDexAuthor implements IMangaDexAuthor {
  id: string;
  biography: Array<string>;
  createdAt: Date;
  imageUrl: NetworkImage;
  mangaIds: Array<string>;
  name: string;
  updatedAt: Date;

  constructor(a: Author) {
    this.id = a.id;
    this.biography = a.biography;
    this.createdAt = a.createdAt;
    this.imageUrl = new NetworkImage(a.imageUrl);
    this.mangaIds = a.manga.map((val) => val.id);
    this.name = a.name;
    this.updatedAt = a.updatedAt;
  }
}

export class MangaDexCover implements IMangaDexCover {
  id: string;
  createdAt: Date;
  description: string;
  image256: NetworkImage;
  image512: NetworkImage;
  imageSource: NetworkImage;
  locale: string;
  mangaId: string;
  updatedAt: Date;
  volume: string;

  constructor(c: Cover) {
    this.id = c.id;
    this.createdAt = c.createdAt;
    this.description = c.description;
    this.image256 = new NetworkImage(c.image256);
    this.image512 = new NetworkImage(c.image512);
    this.imageSource = new NetworkImage(c.imageSource);
    this.locale = c.locale;
    this.mangaId = c.manga.id;
    this.updatedAt = c.updatedAt;
    this.volume = c.volume;
  }
}

export class MangaDexTag implements IMangaDexTag {
  id: string;
  name: string;
  description: string;
  localizedName: MangaDexLocalizedString;
  localizedDescription: MangaDexLocalizedString;
  group: string;

  constructor(t: any) {
    this.id = t.id;
    this.name = t.name;
    this.description = t.description;
    this.localizedName = new MangaDexLocalizedString(t.localizedName);
    this.localizedDescription = new MangaDexLocalizedString(t.localizedDescription);
    this.group = t.group;
  }
}

export class MangaDexLocalizedString implements IMangaDexLocalizedString {
  locale: string;
  string: string;

  constructor(localizedString: any) {
    this.locale = localizedString.availableLocales[0];
    this.string = localizedString[this.locale];
  }
}

export class MangaDexSearchResults implements IMangaDexSearchResults {
  titles: Array<MangaDexTitle>;
  totalResults: number;

  constructor(titles: Array<MangaDexTitle>, totalResults: number) {
    this.titles = titles;
    this.totalResults = totalResults;
  }
}
