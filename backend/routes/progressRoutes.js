const express = require("express");
const router = express.Router();

const progressController = require("../controllers/progressController");
const authMiddleware = require("../middlewares/authMiddleware");

// Marcar lección como completada (requiere token)
router.post("/complete", progressController.completar);
router.get("/course/:courseId", authMiddleware, progressController.progresoCurso);

module.exports = router;