import { IPage } from "../../interfaces/manga";

export default class Page implements IPage {
  constructor(public url: string, public fileName: string, public pageNumber: number, public chapterTitle: string) {}
}
