import { IMangaDetails } from "../../interfaces/manga";

export default class MangaDetails implements IMangaDetails {
  constructor(
    public readonly authors: string = "",
    public readonly genres: string = "",
    public readonly releaseDate: string = "",
    public readonly status: string = "",
    public readonly description: string = ""
  ) {}
}
