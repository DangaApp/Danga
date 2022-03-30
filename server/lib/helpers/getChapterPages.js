const puppeteer = require("puppeteer");

const Page = require("../Page.js");

module.exports = async (chapter) => {
  const browser = await puppeteer.launch();
  const [page] = await browser.pages();
  await page.goto(chapter.url, { waitUntil: "networkidle0" });
  const imageUrls = await page.evaluate(() =>
    [...document.querySelectorAll("div.ImageGallery div[ng-repeat] img")].map((elem) => elem.src)
  );
  await browser.close();

  const pages = [];
  for (let i = 0; i < imageUrls.length; i++) {
    const url = imageUrls[i];
    const extension = url.split(/[#?]/)[0].split(".").pop().trim();
    const filename = sanitize(`${i + 1}.${extension}`);
    pages.push(new Page(url, filename));
  }
  return pages;
};
