import NetworkImage from "../models/NetworkImage";

export interface IMangaDexTitle {
  id: string;
  title: string;
  altTitles: Array<string>;
  authors: Array<IMangaDexAuthor>;
  artists: Array<IMangaDexAuthor>;
  contentRating: MangaDexContentRating;
  createdAt: Date;
  description: string;
  isLocked: boolean;
  lastChapter: string;
  lastVolume: string;
  localizedAltTitles: Array<IMangaDexLocalizedString>;
  localizedDescription: IMangaDexLocalizedString;
  localizedTitle: IMangaDexLocalizedString;
  mainCover: IMangaDexCover | undefined; // Set in the init method
  originalLanguage: string;
  publicationDemographic: MangaDexPublicationDemographic;
  state: string;
  status: MangaDexStatus;
  tags: Array<IMangaDexTag>;
  updatedAt: Date;
  version: number;
  year: number;
}

export interface IMangaDexAuthor {
  id: string;
  biography: Array<string>;
  createdAt: Date;
  imageUrl: NetworkImage;
  mangaIds: Array<string>;
  name: string;
  updatedAt: Date;
}

export interface IMangaDexCover {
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
}

export interface IMangaDexTag {
  id: string;
  name: string;
  description: string;
  localizedName: IMangaDexLocalizedString;
  localizedDescription: IMangaDexLocalizedString;
  group: string;
}

export interface IMangaDexLocalizedString {
  locale: string;
  string: string;
}

export interface IMangaDexSearchResults {
  titles: Array<IMangaDexTitle>;
  totalResults: number;
}

export type MangaDexContentRating = "safe" | "suggestive" | "erotica" | "pornographic";

export type MangaDexPublicationDemographic = "shounen" | "shoujo" | "josei" | "seinen";

export type MangaDexStatus = "ongoing" | "completed" | "hiatus" | "cancelled";
