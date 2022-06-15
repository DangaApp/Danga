//TODO: Pull the logic out to the controller file
const express = require("express");

const router = express.Router();

router.get("/downloadQueue", async (req, res) => {
  let queues = Engine.downloadManager.getQueues();
  res.send(JSON.stringify({ queues: queues }));
});

module.exports = router;
