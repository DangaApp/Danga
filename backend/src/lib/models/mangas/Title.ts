export class Title {
  posterUrl: string;

  constructor(public title: string, public id: string) {
    this.posterUrl = `https://cover.nep.li/cover/${id}.jpg`;
  }
}
