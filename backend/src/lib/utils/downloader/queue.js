class Queue {
  constructor(name) {
    this.name = name;
    this.queue = [];
  }

  addToQueue(job) {
    this.queue.push(job);
  }

  removeFromQueue() {
    this.queue.shift();
  }

  getQueue() {
    return this.queue;
  }

  clearQueue() {
    this.queue = [];
  }

  checkIfAllComplete() {
    return this.queue.every((value) => value.complete == true);
  }
}

module.exports = Queue;
