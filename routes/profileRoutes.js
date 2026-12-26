const express = require("express");
const router = express.Router();

const profileController = require("../controllers/profileController");
const { isAuthenticated } = require("../middleware/authMiddleware");

// Show Profile
router.get("/", isAuthenticated, profileController.showProfile);

// Update Profile
router.post("/update", isAuthenticated, profileController.updateProfile);

module.exports = router;