const Logger = require("../helpers/logger");
const Time = require("../helpers/time");

function Source(name, url) {
  this.name = name;
  this.url = url;
  this.mangasCache = [];
  this.timeOfLastUpdate = 0;

  // child functions
  this.fetchMangas = async () => {
    Logger.errorWithLineNum();
  };
  this.fetchManga = async (mangaId) => {
    Logger.errorWithLineNum();
  };
  this.fetchChapters = async (mangaId) => {
    Logger.errorWithLineNum();
  };
  this.fetchPages = async (chapter) => {
    Logger.errorWithLineNum();
  };

  this.clearMangasCache = () => {
    this.mangasCache = [];
  };

  this.getMangas = async (forceDownload = false) => {
    // Force redownload the cache if the cache is older than an hour
    let timeSinceUpdate = Time.timeSince(this.timeOfLastUpdate);
    if (timeSinceUpdate > 3600000) {
      forceDownload = true;
    }
    // Return the cached Mangas
    if (this.mangasCache.length > 0 && !forceDownload) {
      Logger.debug("Sending cached mangas");
      return this.mangasCache;
    }
    Logger.debug("Downloading mangas");

    // Download the manga list since the cache was empty
    try {
      this.mangasCache = await this.fetchMangas();
      this.timeOfLastUpdate = Time.getCurrentTime();
    } catch (err) {
      Logger.error(err, "getMangas");
    }
    return this.mangasCache;
  };
}

module.exports = Source;
