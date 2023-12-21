import * as version from "../config/version.config.json";

export default abstract class Version {
  static getCurrentVersion(): string {
    return version.softwareVersion;
  }

  static checkAvailableBackendVersion(): string {
    // Reach out to github to get the latest available version
    return "x.x.x";
  }

  static checkAvailableFrontendVersion(): string {
    // Reach out to github to get the latest available version
    return "x.x.x";
  }
}
