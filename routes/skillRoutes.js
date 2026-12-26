const express = require("express");
const router = express.Router();

const skillController = require("../controllers/skillController");
const { isAuthenticated } = require("../middleware/authMiddleware");

// Show skills page
router.get("/", isAuthenticated, skillController.showSkills);

// Add skill
router.post("/add", isAuthenticated, skillController.addSkill);

// Delete skill
router.post("/delete/:id", isAuthenticated, skillController.deleteSkill);

module.exports = router;