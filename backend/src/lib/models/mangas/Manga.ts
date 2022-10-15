import MangaDetails from "./MangaDetails";
import { IManga } from "../../interfaces/manga";

export default class Manga implements IManga {
  constructor(
    public readonly id: string,
    public readonly url: string,
    public readonly title: string,
    public readonly coverImageURL: string,
    public readonly details: MangaDetails
  ) {}
}
