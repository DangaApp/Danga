const Version = require("../utils/version");

var version = new Version();

const getVersion = (req, res) => {
  let version = version.getCurrentVersion();
  res.send(JSON.stringify({ version: version }));
};

const getAvailableBackendVersion = (req, res) => {
  let newVersion = version.checkAvailableBackendVersion();
  res.send(JSON.stringify({ newBackendVersion: newVersion }));
};

const getAvailableFrontendVersion = (req, res) => {
  let newVersion = version.checkAvailableFrontendVersion();
  res.send(JSON.stringify({ newFrontendVersion: newVersion }));
};

const getInstallType = (req, res) => {
  let installType = version.getInstallType();
  res.send(JSON.stringify({ installType: installType }));
};

module.exports = {
  getVersion,
  getAvailableFrontendVersion,
  getAvailableBackendVersion,
  getInstallType,
};
