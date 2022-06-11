const { MongoClient } = require("mongodb");

module.exports = class {
  constructor() {
    this.mongoUrl = process.env.ME_CONFIG_MONGODB_URL;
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
};
