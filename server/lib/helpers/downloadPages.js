const fs = require("fs");
const https = require("https");
var archiver = require("archiver");

const downloadToPath = (url, path) => {
  https.get(url, (res) => {
    const filePath = fs.createWriteStream(path);
    res.pipe(filePath);
    filePath.on("finish", () => {
      filePath.close();
      console.log(`Download Completed for ${url}`);
    });
  });
};

const createDirectory = (path) => {
  if (!fs.existsSync(path)) {
    fs.mkdirSync(path, { recursive: true });
  }
};

module.exports.downloadChapter = (pages, chapter, downloadDir) => {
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
};
