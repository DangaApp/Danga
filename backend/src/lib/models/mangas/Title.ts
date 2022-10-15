import { ITitle } from "../../interfaces/manga";

export default class Title implements ITitle {
  constructor(
    public readonly title: string,
    public readonly id: string,
    public readonly sources: Array<string>,
    public readonly posterUrl: string
  ) {}
}
