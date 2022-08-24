import * as fs from "fs";

import * as version from "../config/version.config.json";

export const getCurrentVersion = (): string => {
  return version.softwareVersion;
};

export const checkAvailableBackendVersion = (): string => {
  // Reach out to github to get the latest available version
  return "x.x.x";
};

export const checkAvailableFrontendVersion = (): string => {
  // Reach out to github to get the latest available version
  return "x.x.x";
};
