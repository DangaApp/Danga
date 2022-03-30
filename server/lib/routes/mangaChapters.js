const axios = require("axios");
const { JSDOM } = require("jsdom");
const axiosRetry = require("axios-retry");

const Chapter = require("../engines/Chapter.js");

module.exports = async (id) => {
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
  return JSON.stringify(chapters);
};
