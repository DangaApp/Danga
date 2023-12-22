import * as puppeteer from 'puppeteer';
import axios from 'axios';
import axiosRetry from 'axios-retry';
import { JSDOM } from 'jsdom';

import { Source } from './Source';
import Title from '../models/mangas/Title';
import TitleSource from '../models/mangas/TitleSource';
import Chapter from '../models/mangas/Chapter';
import ChapterSource from '../models/mangas/ChapterSource';
import Page from '../models/mangas/Page';
import Stumper from 'stumper';

import Sleep from '../utils/Sleep';

let browserOptions: Record<string, unknown>;

// For when running in Docker container
if (process.env.DOCKER == 'true') {
  Stumper.debug('Setting Docker browser options', 'MangaLife');
  browserOptions = {
    executablePath: '/usr/bin/google-chrome',
    args: ['--no-sandbox'],
  };
} else {
  Stumper.debug('Setting non-Docker browser options', 'MangaLife');
  browserOptions = {
    headless: true,
    args: [
      '--disable-gpu',
      '--disable-dev-shm-usage',
      '--disable-setuid-sandbox',
      '--no-sandbox',
    ],
    dumpio: true,
  };
}

export class MangaLife extends Source {
  constructor() {
    super('MangaLife', 'https://manga4life.com');
  }

  async fetchTitles(): Promise<Array<Title>> {
    const browser = await puppeteer.launch(browserOptions);
    const page = await browser.newPage();

    await page.goto('https://manga4life.com/directory', {
      waitUntil: 'networkidle0',
    });
    await page.waitForSelector('div[ng-repeat]');

    const res = await page.evaluate(() => {
      const elements = document.querySelectorAll('div[ng-repeat] a');

      const results: Array<Array<string>> = [];

      for (let i = 0; i < elements.length; i++) {
        const elem = elements.item(i);
        if (elem instanceof HTMLAnchorElement && elem.textContent != null) {
          if (elem.href != undefined) {
            const mangaId = elem.href.split('/').pop();
            if (mangaId) {
              // [MangaTitle, MangaID]
              const info = [elem.textContent, mangaId];
              results.push(info);
            }
          }
        }
      }
      return results;
    });

    await browser.close();

    const titles = res.map((ele) => {
      return new Title(ele[0], [new TitleSource(this.name, ele[1])]);
    });

    return titles;
  }

  async fetchChapters(mangaId: string): Promise<Chapter[]> {
    axiosRetry(axios, { retries: 3, retryDelay: axiosRetry.exponentialDelay });
    const response = await axios.get(
      `https://manga4life.com/rss/${mangaId}.xml`
    );
    const dom = new JSDOM('');
    const DOMParser = dom.window.DOMParser;
    const parser = new DOMParser();
    const document = parser.parseFromString(response.data, 'text/xml');
    const chapters = [...document.querySelectorAll('item')].map((elem) => {
      let url: string | undefined = '';
      let title: string | undefined = '';

      if (elem) {
        url =
          elem.querySelector('link')?.textContent?.replace(/-page-\d+/, '') ??
          '';
        title =
          elem
            .querySelector('title')
            ?.textContent?.split(' ')
            .slice(-2)
            .join(' ') ?? '';
      }
      return new Chapter(title, [new ChapterSource(this.name, url, mangaId)]);
    });
    return chapters;
  }

  async fetchPages(
    chapterTitle: string,
    chapterSource: ChapterSource
  ): Promise<Page[]> {
    const browser = await puppeteer.launch(browserOptions);
    const [page] = await browser.pages();
    await page.goto(chapterSource.url, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('div.ImageGallery div[ng-repeat] img');
    await Sleep.sleepMilliSec(500);
    const imageUrls = await page.evaluate(() => {
      const elements = Array.from(
        document.querySelectorAll('div.ImageGallery div[ng-repeat] img')
      );
      return elements.map((elem) => {
        if (elem instanceof HTMLImageElement) {
          return elem.src;
        }
        return '';
      });
    });

    const pages = [];
    for (let i = 0; i < imageUrls.length; i++) {
      const url: string = imageUrls[i];
      const extension = url?.split(/[#?]/)[0]?.split('.')?.pop()?.trim();
      const filename = `${i + 1}.${extension}`;
      const page = new Page(url, filename, i + 1, chapterTitle);
      pages.push(page);
    }
    await browser.close();
    return pages;
  }
}
