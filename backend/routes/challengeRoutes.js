const express = require("express");
const router = express.Router();

const challengeController = require("../controllers/challengeController");
const authMiddleware = require("../middlewares/authMiddleware");
const requireAdmin = require("../middlewares/requireAdmin");

router.post("/", authMiddleware, requireAdmin, challengeController.crear);
router.get("/lesson/:lessonId", authMiddleware, challengeController.listarPorLeccion);
router.post("/submit", authMiddleware, challengeController.submit);

module.exports = router;