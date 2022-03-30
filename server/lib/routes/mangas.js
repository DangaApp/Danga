const puppeteer = require("puppeteer");

module.exports = async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  await page.goto("https://manga4life.com/directory/", { waitUntil: "networkidle0" });
  await page.waitForSelector("div[ng-repeat]");
  const titles = await page.evaluate(() => {
    return [...document.querySelectorAll("div[ng-repeat] a")].map((elem) => [elem.textContent, elem.href.split("/").pop()]);
  });
  await browser.close();
  return JSON.stringify(titles);
};
