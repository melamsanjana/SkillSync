const express = require("express");

const router = express.Router();

const exchangeController =
    require("../controllers/exchangeController");

const { isAuthenticated } =
    require("../middleware/authMiddleware");

const upload =
    require("../middleware/uploadMiddleware");


// =========================================
// OPEN WORKSPACE
// =========================================

router.get(
    "/:id",
    isAuthenticated,
    exchangeController.showWorkspace
);


// =========================================
// TEACHER CREATES TOPIC
// =========================================

router.post(
    "/:id/topics/add",
    isAuthenticated,
    exchangeController.addTopic
);


// =========================================
// LEARNER COMPLETES TOPIC
// =========================================

router.post(
    "/topics/:id/complete",
    isAuthenticated,
    exchangeController.completeTopic
);


// =========================================
// TEACHER UPLOADS MATERIAL
// =========================================

router.post(
    "/topics/:id/material",
    isAuthenticated,
    upload.single("material"),
    exchangeController.uploadMaterial
);


// =========================================
// LEARNER ASKS DOUBT
// =========================================

router.post(
    "/topics/:id/doubt",
    isAuthenticated,
    exchangeController.askDoubt
);


// =========================================
// TEACHER REPLIES
// =========================================

router.post(
    "/doubts/:id/reply",
    isAuthenticated,
    exchangeController.replyDoubt
);


module.exports = router;