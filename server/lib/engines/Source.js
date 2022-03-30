module.exports = class {
  constructor(name) {
    this.name = name;
  }

  downloadChapter(pages, chapter, downloadDir) {
    const archive = archiver("zip", { zlib: { level: 9 } });
    var outPath = `${downloadDir}/${chapter.title}.zip`;
    const stream = fs.createWriteStream(outPath);
    var tmpDirectory = `/downloads/tmp/${chapter.title}`;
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