import { IPage } from "../../interfaces/manga";

export default class Page implements IPage {
  constructor(
    public readonly url: string,
    public readonly fileName: string,
    public readonly pageNumber: number,
    public readonly chapterTitle: string
  ) {}
}
