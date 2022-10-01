// TODO: Fix errors in file

import * as path from "path";
import * as puppeteer from "puppeteer";
import axios from "axios";
import axiosRetry from "axios-retry";
import { JSDOM } from "jsdom";
// const sanitize = require("sanitize-filename");

import { Source } from "./Source";
import Manga from "../models/mangas/Manga";
import Title from "../models/mangas/Title";
import Chapter from "../models/mangas/Chapter";
import Page from "../models/mangas/Page";
import MangaDetails from "../models/mangas/MangaDetails";
import { Logger } from "../utils/Logger";

import Sleep from "../utils/Sleep";

let browserOptions: {};

// For when running in Docker container
if (process.env.DOCKER == "true") {
  Logger.debug("Setting Docker browser options", "MangaLife");
  browserOptions = {
    executablePath: "/usr/bin/google-chrome",
    args: ["--no-sandbox"],
  };
} else {
  Logger.debug("Setting non-Docker browser options", "MangaLife");
  browserOptions = {
    headless: true,
    args: ["--disable-gpu", "--disable-dev-shm-usage", "--disable-setuid-sandbox", "--no-sandbox"],
    dumpio: true,
  };
}

export class MangaLife extends Source {
  constructor() {
    super("MangaLife", "https://manga4life.com");
  }

  async fetchTitles(): Promise<Array<Title>> {
    const browser = await puppeteer.launch(browserOptions);
    const page = await browser.newPage();

    await page.goto("https://manga4life.com/directory", { waitUntil: "networkidle0" });
    await page.waitForSelector("div[ng-repeat]");

    const res = await page.evaluate(() => {
      const elements = document.querySelectorAll("div[ng-repeat] a");

      const results: Array<Array<string>> = [];

      for (let i = 0; i < elements.length; i++) {
        const elem = elements.item(i);
        if (elem instanceof HTMLAnchorElement && elem.textContent != null) {
          if (elem.href != undefined) {
            let posterURLRegex = /https:\/\/.+\.(png|jpg|jpeg)/;
            let match = elem.outerHTML.match(posterURLRegex);
            let posterURL = "";
            if (match) {
              posterURL = match[0];
            }
            let title = [elem.textContent, elem.href.split("/").pop()!, posterURL];
            results.push(title);
          }
        }
      }
      return results;
    });

    await browser.close();

    let titles = res.map((ele) => {
      return new Title(ele[0], ele[1], [this.Name], ele[2]);
    });

    return titles;
  }

  async fetchManga(mangaId: string): Promise<Manga> {
    const browser = await puppeteer.launch(browserOptions);
    const page = await browser.newPage();

    await page.goto(`https://manga4life.com/manga/${mangaId}`, { waitUntil: "networkidle0" });
    await page.waitForSelector(".list-group-item.d-none.d-md-block:nth-child(9)");

    const [titleElem] = await page.$x("/html/body/div[2]/div/div/div/div/div[1]/div[3]/ul/li");
    const [authorsElem] = await page.$x("/html/body/div[2]/div/div/div/div/div[1]/div[3]/ul/li[./span = 'Author(s):']");
    const [genresElem] = await page.$x("/html/body/div[2]/div/div/div/div/div[1]/div[3]/ul/li[./span = 'Genre(s):']");
    const [releasedateElem] = await page.$x("/html/body/div[2]/div/div/div/div/div[1]/div[3]/ul/li[./span = 'Released:']");
    const [statusElem] = await page.$x("/html/body/div[2]/div/div/div/div/div[1]/div[3]/ul/li[./span = 'Status:']");
    const [descriptionElem] = await page.$x("/html/body/div[2]/div/div/div/div/div[1]/div[3]/ul/li[./span = 'Description:']");
    const [coverImage] = await page.$x("/html/body/div[2]/div/div/div/div/div[1]/div[1]");

    const details = new MangaDetails();

    let title = await page.evaluate((elem) => [...elem.querySelectorAll("h1")].map((a) => a.textContent).join(", "), titleElem);
    let coverURL = await page.evaluate((elem) => [...elem.querySelectorAll("img")].map((img) => img.src).join(", "), coverImage);
    details.authors = await page.evaluate(
      (elem) => [...elem.querySelectorAll("a")].map((a) => a.textContent).join(", "),
      authorsElem
    );
    details.genres = await page.evaluate(
      (elem) => [...elem.querySelectorAll("a")].map((a) => a.textContent).join(", "),
      genresElem
    );
    details.releaseDate = await page.evaluate(
      (elem) => [...elem.querySelectorAll("a")].map((a) => a.textContent).join(", "),
      releasedateElem
    );
    details.status = await page.evaluate(
      (elem) => [...elem.querySelectorAll("a")].map((a) => a.textContent).join(", "),
      statusElem
    );
    details.description = await page.evaluate((elem) => elem.querySelector("div").textContent, descriptionElem);

    await browser.close();
    let manga = new Manga(mangaId, `https://manga4life.com/manga/${mangaId}`, title, coverURL, details);
    return manga;
  }

  async fetchChapters(mangaId: string): Promise<Chapter[]> {
    axiosRetry(axios, { retries: 3, retryDelay: axiosRetry.exponentialDelay });
    const response = await axios.get(`https://manga4life.com/rss/${mangaId}.xml`);
    const dom = new JSDOM("");
    const DOMParser = dom.window.DOMParser;
    const parser = new DOMParser();
    const document = parser.parseFromString(response.data, "text/xml");
    const chapters = [...document.querySelectorAll("item")].map((elem) => {
      let url: string | undefined = "";
      let title: string | undefined = "";

      if (elem) {
        url = elem.querySelector("link")?.textContent?.replace(/-page-\d+/, "") ?? "";
        title = elem.querySelector("title")?.textContent?.split(" ").slice(-2).join(" ") ?? "";
      }
      return new Chapter(url, title, mangaId);
    });
    return chapters;
  }

  async fetchPages(chapter: Chapter): Promise<Page[]> {
    const browser = await puppeteer.launch(browserOptions);
    const [page] = await browser.pages();
    console.log("loading page...");
    await page.goto(chapter.url, { waitUntil: "domcontentloaded" });
    await page.waitForSelector("div.ImageGallery div[ng-repeat] img");
    await Sleep.sleepMilliSec(500);
    console.log("page loaded");
    const imageUrls = await page.evaluate(() =>
      [...document.querySelectorAll("div.ImageGallery div[ng-repeat] img")].map((elem) => {
        if (elem instanceof HTMLImageElement) {
          return elem.src;
        }
        return "";
      })
    );

    console.log("page parsed");
    const pages = [];
    for (let i = 0; i < imageUrls.length; i++) {
      const url: string = imageUrls[i];
      const extension = url?.split(/[#?]/)[0]?.split(".")?.pop()?.trim();
      const filename = `${i + 1}.${extension}`;
      let page = new Page(url, filename, i + 1, chapter.title);
      pages.push(page);
    }
    await browser.close();
    return pages;
  }
}
