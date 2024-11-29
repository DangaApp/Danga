import { Source } from "./Source";
import { MangadexSource } from "./Mangadex.source";

export type SourceType = "mangadex";

export const sources: Source[] = [new MangadexSource()];
