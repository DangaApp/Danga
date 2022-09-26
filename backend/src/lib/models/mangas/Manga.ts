import MangaDetails from "./MangaDetails";
import { IManga } from "../../interfaces/manga";

export default class Manga implements IManga {
  constructor(
    public id: string,
    public url: string,
    public title: string,
    public coverImageURL: string,
    public details: MangaDetails
  ) {}
}
