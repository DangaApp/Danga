const Discord = require("./discord");

module.exports.types = {
  discord: Discord,
};

module.exports.getTypeFromName = (name) => {
  return this.types[name];
};
