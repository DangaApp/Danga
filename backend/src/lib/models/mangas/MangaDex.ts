import { Manga, Author, Cover } from "mangadex-full-api";

export class MangaDexTitle {
  private ready: boolean;
  readonly id: string;
  readonly title: string;
  readonly altTitles: Array<string>;
  readonly authors: Array<MangaDexAuthor>;
  readonly artists: Array<MangaDexAuthor>;
  readonly contentRating: MangaDexContentRating;
  readonly createdAt: Date;
  readonly description: string;
  readonly isLocked: boolean;
  readonly lastChapter: string;
  readonly lastVolume: string;
  readonly localizedAltTitles: Array<MangaDexLocalizedString>;
  readonly localizedDescription: MangaDexLocalizedString;
  readonly localizedTitle: MangaDexLocalizedString;
  private _mainCover: MangaDexCover | undefined; // Set in the init method
  readonly originalLanguage: string;
  readonly publicationDemographic: MangaDexPublicationDemographic;
  readonly state: string;
  readonly status: MangaDexStatus;
  readonly tags: Array<MangaDexTag>;
  readonly updatedAt: Date;
  readonly version: number;
  readonly year: number;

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
    this._mainCover = new MangaDexCover(await Cover.get(m.mainCover.id));
    this.ready = true;
  }

  isReady(): boolean {
    return this.ready;
  }

  get mainCover(): MangaDexCover | undefined {
    return this._mainCover;
  }
}

export class MangaDexAuthor {
  readonly id: string;
  readonly biography: Array<String>;
  readonly createdAt: Date;
  readonly imageUrl: string;
  readonly mangaIds: Array<string>;
  readonly name: string;
  readonly updatedAt: Date;

  constructor(a: Author) {
    this.id = a.id;
    this.biography = a.biography;
    this.createdAt = a.createdAt;
    this.imageUrl = a.imageUrl;
    this.mangaIds = a.manga.map((val) => val.id);
    this.name = a.name;
    this.updatedAt = a.updatedAt;
  }
}

export class MangaDexCover {
  readonly id: string;
  readonly createdAt: Date;
  readonly description: string;
  readonly image256: string;
  readonly image512: string;
  readonly imageSource: string;
  readonly locale: string;
  readonly mangaId: string;
  readonly updatedAt: Date;
  readonly volume: string;

  constructor(c: Cover) {
    this.id = c.id;
    this.createdAt = c.createdAt;
    this.description = c.description;
    this.image256 = c.image256;
    this.image512 = c.image512;
    this.imageSource = c.imageSource;
    this.locale = c.locale;
    this.mangaId = c.manga.id;
    this.updatedAt = c.updatedAt;
    this.volume = c.volume;
  }
}

export class MangaDexTag {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly localizedName: MangaDexLocalizedString;
  readonly localizedDescription: MangaDexLocalizedString;
  readonly group: string;

  constructor(t: any) {
    this.id = t.id;
    this.name = t.name;
    this.description = t.description;
    this.localizedName = new MangaDexLocalizedString(t.localizedName);
    this.localizedDescription = new MangaDexLocalizedString(t.localizedDescription);
    this.group = t.group;
  }
}

export type MangaDexContentRating = "safe" | "suggestive" | "erotica" | "pornographic";

export type MangaDexPublicationDemographic = "shounen" | "shoujo" | "josei" | "seinen";

export type MangaDexStatus = "ongoing" | "completed" | "hiatus" | "cancelled";

export class MangaDexLocalizedString {
  readonly locale: string;
  readonly string: string;

  constructor(localizedString: any) {
    this.locale = localizedString.availableLocales[0];
    this.string = localizedString[this.locale];
  }
}
