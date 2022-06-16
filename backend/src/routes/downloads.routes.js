const express = require("express");
const downloadsController = require("../controllers/downloads.controller");

const router = express.Router();

router.get("/queue", downloadsController.getQueue);

router.post("/addDownload");

router.post("/removeDownload/:id");

router.post("/startDownload");

router.post("/stopDownload");

router.post("/clearQueue");

module.exports = router;
