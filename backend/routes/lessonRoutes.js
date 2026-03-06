const express = require("express");
const router = express.Router();
const requireAdmin = require("../middlewares/requireAdmin");

const lessonController = require("../controllers/lessonController");
const authMiddleware = require("../middlewares/authMiddleware");

// Crear lección (requiere token)
router.post("/", authMiddleware, requireAdmin, lessonController.crear);

// Listar lecciones por curso
router.get("/course/:courseId", lessonController.listarPorCurso);
router.get("/:id", lessonController.obtenerSegura);

module.exports = router;
