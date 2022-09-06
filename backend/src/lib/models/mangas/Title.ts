import { ITitle } from "../../interfaces/manga";

export default class Title implements ITitle {
  posterUrl: string;

  constructor(public title: string, public id: string, public source: string) {
    this.posterUrl = `https://temp.compsci88.com/cover/${id}.jpg`;
  }
}
