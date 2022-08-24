import { MangaDetails } from "./MangaDetails";

export class Manga {
  coverImageUrl: string;

  constructor(public id: string, public url: string, public title: string, public details: MangaDetails) {
    this.coverImageUrl = `https://cover.nep.li/cover/${id}.jpg`;
  }
}
