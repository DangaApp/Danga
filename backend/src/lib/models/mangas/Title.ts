import { ITitle } from "../../interfaces/manga";

export default class Title implements ITitle {
  constructor(public title: string, public id: string, public sources: Array<string>, public posterUrl: string) {}
}
