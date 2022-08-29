import mongoose from "mongoose";

export class Database {
  private static instance: Database;

  private url: string = "mongodb://root:pass@127.0.0.1:27017/danga";

  private constructor() {
    this.init();
  }

  static getInstance(): Database {
    if (!Database.instance) {
      Database.instance = new Database();
    }
    return Database.instance;
  }

  private async init(): Promise<void> {
    await mongoose.connect(this.url);
  }
}
