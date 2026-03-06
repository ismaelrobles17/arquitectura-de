const express = require("express");
const router = express.Router();
const requireAdmin = require("../middlewares/requireAdmin");

const courseController = require("../controllers/courseController");
const authMiddleware = require("../middlewares/authMiddleware");

// Público: listar y ver por id
router.get("/", courseController.listar);
router.get("/map", courseController.mapa);
router.get("/map/progress", authMiddleware, courseController.mapaConProgreso);
router.get("/:courseId/lessons", courseController.listarLeccionesDelCurso);
router.get("/:id", courseController.obtenerPorId);

// Protegido: crear curso (por ahora solo con token; luego lo hacemos admin)
router.post("/", authMiddleware, requireAdmin, courseController.crear);

module.exports = router;