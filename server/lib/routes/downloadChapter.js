const getCharacterPages = require("../helpers/getChapterPages.js");
const downloadPages = require("../helpers/downloadPages.js");

module.exports = (chapters) => {
  chapters.forEach((chapter) => {
    let pages = getCharacterPages(chapter);
    downloadPages.downloadChapter(pages, chapter, "Manga name");
  });
};
