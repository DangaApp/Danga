import { ITitle } from "../../interfaces/manga";

export class Title implements ITitle {
  posterUrl: string;

  constructor(public title: string, public id: string) {
    this.posterUrl = `https://cover.nep.li/cover/${id}.jpg`;
  }
}
