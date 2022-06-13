const https = require("https");
const fs = require("fs");

class DownloadJob {
  constructor(url, destination) {
    this.url = url;
    this.destination = destination;
    this.complete = false;
  }

  start() {
    https.get(this.url, (res) => {
      const filePath = fs.createWriteStream(this.destination);
      res.pipe(filePath);
      filePath.on("finish", () => {
        this.complete = true;
        filePath.close();
        console.log(`Download Completed for ${this.url}`);
      });
    });
  }

  isComplete() {
    return this.complete;
  }
}

module.exports = DownloadJob;
