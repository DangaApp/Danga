const fs = require("fs");
const archiver = require("archiver");

// Sources
const MangaLife = require("../sources/mangaLife");

const DownloadManager = require("./downloader/downloadManager");
const Sleep = require("./sleep");
const Logger = require("./logger");

const Engine = {
  downloadManager: new DownloadManager(),

  getSources() {
    return [MangaLife];
  },

  getSourceNamesAndUrls() {
    return this.getSources().map((source) => {
      return { name: source.name, url: source.url };
    });
  },

  getSourceNames() {
    return this.getSources().map((source) => source.name);
  },

  getSourceByName(name) {
    return this.getSources()[this.getSourceNames().indexOf(name)];
  },

  getMangas(sourceName) {
    const source = this.getSourceByName(sourceName);
    return source ? source.getMangas() : Promise.resolve([]);
  },

  getManga(sourceName, mangaId) {
    const source = this.getSourceByName(sourceName);
    return source ? source.fetchManga(mangaId) : Promise.resolve({ id: "", url: "", title: "", coverImageUrl: "", details: {} });
  },

  getChapters(sourceName, mangaId) {
    const source = this.getSourceByName(sourceName);
    return source ? source.fetchChapters(mangaId) : Promise.resolve([]);
  },

  getPages(sourceName, chapter) {
    const source = this.getSourceByName(sourceName);
    return source ? source.fetchPages(chapter) : Promise.resolve([]);
  },

  async downloadChapter(source, chapter) {
    const pages = await this.getPages(source, chapter);
    console.log(pages.length);
    const promise = new Promise(async (resolve, reject) => {
      if (pages.length > 0) {
        const archive = archiver("zip", { zlib: { level: 9 } });
        const downloadDir = "/downloads/";
        var outPath = `${downloadDir}/${chapter.title}.cbz`;
        const stream = fs.createWriteStream(outPath);
        var tmpDirectory = `/downloads/tmp/${chapter.mangaId}/${chapter.title}`;
        this.createDirectory(tmpDirectory);
        let queueName = `${chapter.mangaId}-${chapter.title}`;
        pages.forEach((page) => {
          this.downloadManager.addJob(queueName, page.url, `${tmpDirectory}/${page.fileName}`);
        });
        while (!this.downloadManager.isComplete(queueName)) {
          // Do nothing, still downloading
          Logger.log("Downloading...");
          await Sleep.sleepSec(1);
        }
        // Download is complete
        this.downloadManager.deleteQueue(queueName);
        archive
          .directory(tmpDirectory, false)
          .on("error", (err) => reject(err))
          .pipe(stream);

        stream.on("close", () => resolve(outPath));
        archive.finalize();
      } else {
        reject("No pages to download");
      }
    });
    return promise;
  },

  createDirectory(path) {
    if (!fs.existsSync(path)) {
      fs.mkdirSync(path, { recursive: true });
    }
  },
};

module.exports = Engine;
