const Time = require("./time");

const Logger = {
  error(msg, mod = null) {
    const type = "ERROR";
    if (mod != null) {
      console.error(`${Time.getFormattedDate()} - ${type}(${mod}): ${msg})`);
    } else {
      console.error(`${Time.getFormattedDate()} -${type}: ${msg})`);
    }
  },

  warning(msg, mod = null) {
    const type = "WARNING";
    if (mod != null) {
      console.warn(`${Time.getFormattedDate()} - ${type}(${mod}): ${msg})`);
    } else {
      console.warn(`${Time.getFormattedDate()} -${type}: ${msg})`);
    }
  },

  info(msg, mod = null) {
    const type = "INFO";
    if (mod != null) {
      console.info(`${Time.getFormattedDate()} - ${type}(${mod}): ${msg})`);
    } else {
      console.info(`${Time.getFormattedDate()} -${type}: ${msg})`);
    }
  },

  debug(msg, mod = null) {
    const type = "DEBUG";
    if (mod != null) {
      console.debug(`${Time.getFormattedDate()} - ${type}(${mod}): ${msg})`);
    } else {
      console.debug(`${Time.getFormattedDate()} -${type}: ${msg})`);
    }
  },

  log(msg, mod = null) {
    const type = "LOG";
    if (mod != null) {
      console.log(`${Time.getFormattedDate()} - ${type}(${mod}): ${msg})`);
    } else {
      console.log(`${Time.getFormattedDate()} -${type}: ${msg})`);
    }
  },

  errorWithLineNum() {
    this.warning(new Error().stack, "Child Method not defined");
  },
};

module.exports = Logger;
