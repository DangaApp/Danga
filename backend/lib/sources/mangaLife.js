const path = require("path");
const puppeteer = require("puppeteer");
const axios = require("axios");
const axiosRetry = require("axios-retry");
const { JSDOM } = require("jsdom");
// const sanitize = require("sanitize-filename");

const Source = require("./Source");
const Title = require("../models/Title");
const Manga = require("../models/Manga");
const Chapter = require("../models/Chapter");
const Page = require("../models/Page");

const Sleep = require("../helpers/sleep");

// const browserOptions = {
//   headless: true,
//   args: ["--disable-gpu", "--disable-dev-shm-usage", "--disable-setuid-sandbox", "--no-sandbox"],
// };

const browserOptions = {
  headless: true,
  executablePath: path.normalize(path.join(__dirname, "..", "..", "chromium", "chrome.exe")),
};

class MangaLife extends Source {
  constructor() {
    super("MangaLife", "https://manga4life.com");
  }

  async fetchTitles() {
    const browser = await puppeteer.launch(browserOptions);
    const page = await browser.newPage();

    await page.goto("https://manga4life.com/directory", { waitUntil: "networkidle0" });
    await page.waitForSelector("div[ng-repeat]");
    const titleAndId = await page.evaluate(() => {
      return [...document.querySelectorAll("div[ng-repeat] a")].map((elem) => [elem.textContent, elem.href.split("/").pop()]);
    });
    await browser.close();

    const titles = titleAndId.map((entry) => {
      const title = entry[0];
      const id = entry[1];
      return new Title(title, id);
    });
    return titles;
  }

  async fetchManga(id) {
    const browser = await puppeteer.launch(browserOptions);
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
    return manga;
  }

  async fetchChapters(id) {
    axiosRetry(axios, { retries: 3, retryDelay: axiosRetry.exponentialDelay });
    const response = await axios.get(`https://manga4life.com/rss/${id}.xml`);
    const dom = new JSDOM("");
    const DOMParser = dom.window.DOMParser;
    const parser = new DOMParser();
    const document = parser.parseFromString(response.data, "text/xml");
    const chapters = [...document.querySelectorAll("item")].map((elem) => {
      const url = elem.querySelector("link").textContent.replace(/-page-\d+/, "");
      const title = elem.querySelector("title").textContent.split(" ").slice(-2).join(" ");
      return new Chapter(url, title);
    });
    return chapters;
  }

  async fetchPages(chapter) {
    const browser = await puppeteer.launch(browserOptions);
    const [page] = await browser.pages();
    console.log("loading page...");
    await page.goto(chapter.url, { waitUntil: "domcontentloaded" });
    await page.waitForSelector("div.ImageGallery div[ng-repeat] img");
    await Sleep.sleepMilliSec(500);
    console.log("page loaded");
    const imageUrls = await page.evaluate(() =>
      [...document.querySelectorAll("div.ImageGallery div[ng-repeat] img")].map((elem) => {
        console.log(elem);
        return elem.src;
      })
    );

    console.log("page parsed");
    const pages = [];
    for (let i = 0; i < imageUrls.length; i++) {
      const url = imageUrls[i];
      const extension = url.split(/[#?]/)[0].split(".").pop().trim();
      const filename = `${i + 1}.${extension}`;
      let page = new Page(url, filename, i + 1, chapter.title);
      console.log(page);
      pages.push(page);
    }
    await browser.close();
    return pages;
  }
}

module.exports = MangaLife;
