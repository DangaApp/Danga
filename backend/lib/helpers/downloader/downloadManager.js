const DownloadJob = require("./downloadJob");

class DownloadManager {
  queue = [];
  download = true;
  activeDownload = false;

  constructor() {
    // Immediately start downloader
    this.download();
  }

  clearQueue() {
    this.queue = [];
  }

  getQueue() {
    return this.queue;
  }

  addJob(url, destination) {
    this.queue.push(new DownloadJob(url, destination));
  }

  removeJob() {
    this.queue.shift();
  }

  async download() {
    while (true) {
      while (this.queue.length > 0 && download) {
        this.activeDownload = true;
        await this.queue[0].start();
        this.removeJob();
      }
      this.activeDownload = false;
    }
  }

  startDownload() {
    download = true;
  }

  stopDownload() {
    download = false;
  }

  isDownloading() {
    return this.activeDownload;
  }
}

module.exports = DownloadManager;
