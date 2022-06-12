// Sources
const MangaLife = require("../sources/mangaLife");

class Engine {
  sources = [MangaLife];

  getSources() {
    return sources;
  }

  getSourceNames() {
    return this.sources.map((source) => source.name);
  }

  getSourceNamesandUrls() {
    console.log(MangaLife.getUrl());
    return this.sources.map((source) => {
      return { name: source.name, url: source.url };
    });
  }

  getSourceByName(name) {
    return this.sources[this.getSourceNames().indexOf(name)];
  }

  getMangas(sourceName) {
    const source = this.getSourceByName(sourceName);
    return source ? source.fetchTitles() : Promise.resolve([]);
  }

  getManga(sourceName, mangaId) {
    const source = this.getSourceByName(sourceName);
    return source ? source.fetchManga(mangaId) : Promise.resolve({ id: "", url: "", title: "", coverImageUrl: "", details: {} });
  }

  getChapters(sourceName, mangaId) {
    const source = this.getSourceByName(sourceName);
    return source ? source.fetchChapters(mangaId) : Promise.resolve([]);
  }

  getPages(sourceName, chapter) {
    const source = this.getSourceByName(sourceName);
    return source ? source.fetchPages(chapter) : Promise.resolve([]);
  }
}

module.exports = Engine;
