const Version = require("../utils/version");

const getVersion = (req, res) => {
  let version = Version.getCurrentVersion();
  res.send(JSON.stringify({ version: version }));
};

const getAvailableBackendVersion = (req, res) => {
  let newVersion = Version.checkAvailableBackendVersion();
  res.send(JSON.stringify({ newBackendVersion: newVersion }));
};

const getAvailableFrontendVersion = (req, res) => {
  let newVersion = Version.checkAvailableFrontendVersion();
  res.send(JSON.stringify({ newFrontendVersion: newVersion }));
};

module.exports = {
  getVersion,
  getAvailableFrontendVersion,
  getAvailableBackendVersion,
};
