const fs = require("fs");
const version = require("../config/version.config.json");

const getCurrentVersion = () => {
  return version.softwareVersion;
};

const checkAvailableBackendVersion = () => {
  // Reach out to github to get the latest available version
  return "x.x.x";
};

const checkAvailableFrontendVersion = () => {
  // Reach out to github to get the latest available version
  return "x.x.x";
};

module.exports = {
  getCurrentVersion,
  checkAvailableBackendVersion,
  checkAvailableFrontendVersion,
};
