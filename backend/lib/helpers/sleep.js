module.exports.sleepMilliSec = (time) => {
  return sleep(time);
};

module.exports.sleepSec = (time) => {
  return sleep(time * 1000);
};

module.exports.sleepMin = (time) => {
  return sleep(time * 60 * 1000);
};

const sleep = (time) => {
  return new Promise((r) => setTimeout(r, time));
};
