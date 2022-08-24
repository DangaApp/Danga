class Manga {
  constructor(id, url, title, details) {
    this.id = id;
    this.url = url;
    this.title = title;
    this.coverImageUrl = `https://cover.nep.li/cover/${id}.jpg`;
    this.details = details;
  }
}

module.exports = Manga;
