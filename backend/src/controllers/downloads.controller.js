const Engine = require("../utils/engine");

const getQueue = async (req, res) => {
  let queues = Engine.downloadManager.getQueues();
  res.send(JSON.stringify({ queues: queues }));
};

module.exports = {
  getQueue,
};
