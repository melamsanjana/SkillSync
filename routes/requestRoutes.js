const express = require("express");
const router = express.Router();

const requestController = require("../controllers/requestController");
const { isAuthenticated } = require("../middleware/authMiddleware");

router.get("/", isAuthenticated, requestController.showRequests);

router.get("/sent", isAuthenticated, requestController.showSentRequests);

router.get("/send/:id", isAuthenticated, requestController.showSendRequest);

router.post("/send/:id", isAuthenticated, requestController.sendRequest);

router.post("/accept/:id", isAuthenticated, requestController.acceptRequest);

router.post("/reject/:id", isAuthenticated, requestController.rejectRequest);

module.exports = router;