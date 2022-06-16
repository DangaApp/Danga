const fs = require("fs");
const version = require("../config/version.config.json");

class Version {
  installTypes = {
    service: "Service",
    docker: "Docker",
    unknown: "Unknown",
  };

  constructor() {
    this.version = version.softwareVersion;
    this.type = this.checkInstallType();
  }

  getCurrentVersion() {
    return this.version;
  }

  getInstallType() {
    return this.type;
  }

  checkAvailableBackendVersion() {
    // Reach out to github to get the latest available version
    return "x.x.x";
  }

  checkAvailableFrontendVersion() {
    // Reach out to github to get the latest available version
    return "x.x.x";
  }

  checkInstallType() {
    let type = installType["unknown"];
    if (fs.existsSync("/.dockerenv")) {
      type = installType["docker"];
    } else {
      type = installType["service"];
    }
    return type;
  }
}

module.exports = Version;
