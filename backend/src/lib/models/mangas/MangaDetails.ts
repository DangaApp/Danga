import { IMangaDetails } from "../../interfaces/manga";

export default class MangaDetails implements IMangaDetails {
  constructor(
    public authors: string = "",
    public genres: string = "",
    public releaseDate: string = "",
    public status: string = "",
    public description: string = ""
  ) {}
}
