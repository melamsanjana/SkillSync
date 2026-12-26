const express = require("express");
const router = express.Router();

const { isAuthenticated } = require("../middleware/authMiddleware");

// Dashboard Page
router.get("/", isAuthenticated, (req, res) => {
    res.render("dashboard");
});

module.exports = router;