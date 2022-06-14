const Poster = require("./Poster");

class Title {
  constructor(title, id) {
    this.id = id;
    this.title = title;
    this.posterUrl = `https://cover.nep.li/cover/${id}.jpg`;
  }
}

module.exports = Title;
