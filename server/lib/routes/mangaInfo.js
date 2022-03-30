const puppeteer = require("puppeteer");
const Manga = require("../Manga.js");

module.exports = async (id) => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  await page.goto(`https://manga4life.com/manga/${id}`, { waitUntil: "networkidle0" });
  await page.waitForSelector(".list-group-item.d-none.d-md-block:nth-child(9)");

  const [titleElem] = await page.$x("/html/body/div[2]/div/div/div/div/div[1]/div[3]/ul/li");
  const [authorsElem] = await page.$x("/html/body/div[2]/div/div/div/div/div[1]/div[3]/ul/li[./span = 'Author(s):']");
  const [genresElem] = await page.$x("/html/body/div[2]/div/div/div/div/div[1]/div[3]/ul/li[./span = 'Genre(s):']");
  const [releasedateElem] = await page.$x("/html/body/div[2]/div/div/div/div/div[1]/div[3]/ul/li[./span = 'Released:']");
  const [statusElem] = await page.$x("/html/body/div[2]/div/div/div/div/div[1]/div[3]/ul/li[./span = 'Status:']");
  const [descriptionElem] = await page.$x("/html/body/div[2]/div/div/div/div/div[1]/div[3]/ul/li[./span = 'Description:']");

  const details = {
    authors: "",
    genres: "",
    releasedate: "",
    status: "",
    description: "",
  };

  let title = await page.evaluate((elem) => [...elem.querySelectorAll("h1")].map((a) => a.textContent).join(", "), titleElem);
  details.authors = await page.evaluate(
    (elem) => [...elem.querySelectorAll("a")].map((a) => a.textContent).join(", "),
    authorsElem
  );
  details.genres = await page.evaluate(
    (elem) => [...elem.querySelectorAll("a")].map((a) => a.textContent).join(", "),
    genresElem
  );
  details.releasedate = await page.evaluate(
    (elem) => [...elem.querySelectorAll("a")].map((a) => a.textContent).join(", "),
    releasedateElem
  );
  details.status = await page.evaluate(
    (elem) => [...elem.querySelectorAll("a")].map((a) => a.textContent).join(", "),
    statusElem
  );
  details.description = await page.evaluate((elem) => elem.querySelector("div").textContent, descriptionElem);

  await browser.close();
  let manga = new Manga(id, `https://manga4life.com/manga/${id}`, title, details);
  return JSON.stringify(manga);
};
