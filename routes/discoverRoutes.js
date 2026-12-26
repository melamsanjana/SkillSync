const express = require("express");
const router = express.Router();

const discoverController = require("../controllers/discoverController");
const { isAuthenticated } = require("../middleware/authMiddleware");

router.get("/", isAuthenticated, discoverController.showDiscover);

module.exports = router;