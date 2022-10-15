import MangaDetails from "./MangaDetails";
import { IManga } from "../../interfaces/manga";

export default class Manga implements IManga {
  constructor(public mangaDexId: string, public id: string, public url: string, public title: string) {}
}
