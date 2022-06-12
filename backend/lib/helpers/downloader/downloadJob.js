const https = require("https");

class DownloadJob {
  constructor(url, destination) {
    this.url = url;
    this.destination = destination;
  }

  start() {
    https.get(this.url, (res) => {
      const filePath = fs.createWriteStream(this.destination);
      res.pipe(filePath);
      filePath.on("finish", () => {
        filePath.close();
        console.log(`Download Completed for ${url}`);
      });
    });
  }
}

module.exports = DownloadJob;
