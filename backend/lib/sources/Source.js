const fs = require("fs");
const https = require("https");
const archiver = require("archiver");

module.exports = class {
  constructor(name, url) {
    this.name = name;
    this.url = url;
  }

  get name() {
    return this.name;
  }

  get name() {
    return this.url;
  }

  downloadPages(pages, chapter, downloadDir) {
    const archive = archiver("zip", { zlib: { level: 9 } });
    var outPath = `${downloadDir}/${chapter.title}.zip`;
    const stream = fs.createWriteStream(outPath);
    var tmpDirectory = `../../downloads/tmp/${chapter.title}`;
    createDirectory(tmpDirectory);
    pages.forEach((page) => {
      downloadToPath(page.url, `${tmpDirectory}/${page.fileName}`);
    });
    return new Promise((resolve, reject) => {
      archive
        .directory(tmpDirectory, false)
        .on("error", (err) => reject(err))
        .pipe(stream);

      stream.on("close", () => resolve(outPath));
      archive.finalize();
    });
  }

  downloadChapter(chapter) {
    this.fetchPages(chapter).then((pages) => {
      const promise = new Promise((resolve, reject) => {
        const archive = archiver("zip", { zlib: { level: 9 } });
        const downloadDir = "E:/Documents/GitHub/danga/backend/downloads/tmp/";
        var outPath = `${downloadDir}/${chapter.title}.zip`;
        const stream = fs.createWriteStream(outPath);
        var tmpDirectory = `E:/Documents/GitHub/danga/backend/downloads/tmp/${chapter.title}`;
        this.createDirectory(tmpDirectory);
        pages.forEach((page) => {
          this.downloadToPath(page.url, `${tmpDirectory}/${page.fileName}`);
        });
        console.log("Downloads complete!");
        archive
          .directory(tmpDirectory, false)
          .on("error", (err) => reject(err))
          .pipe(stream);

        stream.on("close", () => resolve(outPath));
        archive.finalize();
      });
    });
    // return new Promise((resolve, reject) => {
    //   archive
    //     .directory(tmpDirectory, false)
    //     .on("error", (err) => reject(err))
    //     .pipe(stream);

    //   stream.on("close", () => resolve(outPath));
    //   archive.finalize();
    // });
    // });
  }

  createDirectory(path) {
    if (!fs.existsSync(path)) {
      fs.mkdirSync(path, { recursive: true });
    }
  }
};
