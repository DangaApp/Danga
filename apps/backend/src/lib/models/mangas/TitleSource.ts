import { ITitleSource } from "../../interfaces/manga";

export default class TitleSource implements ITitleSource {
  constructor(public sourceName: string, public mangaId: string) {}
}
