const express = require("express");
const downloadsController = require("../controllers/downloads.controller");

const authMiddle = require("../middleware/authentication.middleware");

const router = express.Router();

router.get("/queue", authMiddle.authenticateToken, downloadsController.getQueue);

router.post("/addDownload", authMiddle.authenticateToken);

router.post("/removeDownload/:id", authMiddle.authenticateToken);

router.post("/startDownload", authMiddle.authenticateToken);

router.post("/stopDownload", authMiddle.authenticateToken);

router.post("/clearQueue", authMiddle.authenticateToken);

module.exports = router;
