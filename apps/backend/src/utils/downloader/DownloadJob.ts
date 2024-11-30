import path from "node:path";
import fs from "node:fs";
import { ISourceChapter } from "../../sources/Source";
import { PathFormatter } from "../PathFormatter";
import { Mangadex } from "../Mangadex/Mangadex";
import archiver from "archiver";

export class DownloadJob {
  private chapter: ISourceChapter;
  private downloadLocation: string;

  constructor(chapter: ISourceChapter) {
    this.chapter = chapter;
    this.downloadLocation = this.createDownloadLocation();
  }

  public getChapter(): ISourceChapter {
    return this.chapter;
  }

  public start(): void {}

  public cancel(): void {}

  private createDownloadLocation(): string {
    return path.normalize(`/downloads/${this.chapter.mangadexId}/${this.chapter.source}_${this.chapter.sourceChapterId}`);
  }

  private async calculateImportPath(): Promise<string> {
    const chapterInfo = await Mangadex.getChapter(this.chapter.mangadexChapterId);
    return PathFormatter.getSavePath(chapterInfo);
  }

  private async createCBZ(): Promise<void> {
    const importPath = await this.calculateImportPath();
    return new Promise<void>((resolve, reject) => {
      const outputFileName = `${importPath}.cbz`;

      const output = fs.createWriteStream(outputFileName);
      const archive = archiver("zip", {
        zlib: { level: 9 },
      });

      output.on("close", () => {
        console.log(`CBZ file created: ${outputFileName} (${archive.pointer()} total bytes)`);
        resolve();
      });

      archive.on("error", (err) => {
        reject(err);
      });

      archive.pipe(output);

      fs.readdirSync(this.downloadLocation).forEach((file) => {
        const filePath = path.join(this.downloadLocation, file);

        if (/\.(png|jpg|jpeg|gif)$/i.test(file)) {
          console.log(`Adding ${file} to CBZ...`);
          archive.file(filePath, { name: file });
        }
      });

      archive.finalize();
    });
  }
}
