const DownloadJob = require("./downloadJob");
const Queue = require("./queue");

class DownloadManager {
  #queues = [];
  #downloadActive = false;

  startDownload() {
    this.#downloadActive = true;
    this.#download();
  }

  stopDownload() {
    this.#downloadActive = false;
  }

  isDownloading() {
    return this.#downloadActive;
  }

  async #download() {
    // Loop through all of the queues
    for (let i = 0; i < this.#queues.length; i++) {
      let queue = this.#queues[i].getQueue();
      let queueName = this.#queues[i].name;
      while (queue.length > 0 && this.#downloadActive) {
        await queue[0].start();
        this.removeJob(queueName);
      }
    }
    this.#downloadActive = false;
  }

  // Queue Managment
  getQueues() {
    return this.#queues;
  }

  createQueue(name) {
    // Check if the name already exists
    let filtered = this.#queues.filter((value) => value.name == name);
    if (filtered.length == 0) {
      let newQueue = new Queue(name);
      this.#queues.push(newQueue);
      return newQueue;
    }
    return null;
  }

  deleteQueue(name) {
    let newQueues = this.#queues.filter((value) => value.name != name);
    if (newQueues == this.#queues) {
      return false;
    }
    this.#queues = newQueues;
    return true;
  }

  getQueue(name) {
    let filtered = this.#queues.filter((value) => value.name == name);
    if (filtered.length == 1) {
      return filtered[0];
    }
    return null;
  }

  clearQueue(name) {
    let queue = this.getQueue(name);
    queue.clearQueue();
  }

  addJob(name, url, destination) {
    let queue = this.getQueue(name);
    if (queue == null) {
      queue = this.createQueue(name);
    }
    queue.addToQueue(new DownloadJob(url, destination));
    if (!this.#downloadActive) {
      this.startDownload();
    }
  }

  removeJob(name) {
    let queue = this.getQueue(name);
    queue.removeFromQueue(new DownloadJob(name));
  }

  isComplete(name) {
    let queue = this.getQueue(name);
    return queue.checkIfAllComplete();
  }
}

module.exports = DownloadManager;
