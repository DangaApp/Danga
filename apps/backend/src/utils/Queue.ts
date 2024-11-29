export class Queue<T> {
  private queue: T[] = [];

  public enqueue(item: T): void {
    this.queue.push(item);
  }

  public dequeue(): T | undefined {
    return this.queue.shift();
  }

  public getLength(): number {
    return this.queue.length;
  }

  public moveToFront(item: T): void {
    const index = this.queue.indexOf(item);
    if (index !== -1) {
      this.queue.splice(index, 1);
      this.queue.unshift(item);
    }
  }

  public moveToFrontByIndex(index: number): void {
    if (index >= 0 && index < this.queue.length) {
      const deletedItem = this.queue.splice(index, 1)[0];
      this.queue.unshift(deletedItem);
    }
  }

  public moveToBack(item: T): void {
    const index = this.queue.indexOf(item);
    if (index !== -1) {
      this.queue.splice(index, 1);
      this.queue.push(item);
    }
  }

  public moveToBackByIndex(index: number): void {
    if (index >= 0 && index < this.queue.length) {
      const deletedItem = this.queue.splice(index, 1)[0];
      this.queue.push(deletedItem);
    }
  }

  public clear(): void {
    this.queue = [];
  }

  public getAll(): T[] {
    return this.queue;
  }
}
