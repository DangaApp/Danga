//TODO: Look into changing this to use a local db.  Like sqlite

const { MongoClient } = require("mongodb");

class Database {
  constructor() {
    this.mongoUrl = process.env.ME_CONFIG_MONGODB_URL || "mongodb://root:pass@127.0.0.1:27017/";
    this.client = new MongoClient(this.mongoUrl);

    // Database name
    this.dbName = "danga";

    // Collection names
    this.settingsCollection = "settings";
    this.mangaCollection = "manga";

    this.db = null;
    this.settings = null;
    this.manga = null;
  }
}

module.exports = Database;
