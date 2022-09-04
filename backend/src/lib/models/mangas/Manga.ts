import MangaDetails from "./MangaDetails";
import { IManga } from "../../interfaces/manga";

export default class Manga implements IManga {
  coverImageUrl: string;

  constructor(public id: string, public url: string, public title: string, public details: MangaDetails) {
    this.coverImageUrl = `https://cover.nep.li/cover/${id}.jpg`;
  }
}
