const express = require("express");
const router = express.Router();

const validateObjectId = require("../middlewares/validateObjectId");

const {
  listarUsuarios,
  crearUsuario,
  obtenerUsuario,
  actualizarUsuario,
  eliminarUsuario,
} = require("../controllers/usuarioController");

// GET /api/usuarios
router.get("/usuarios", listarUsuarios);

// POST /api/usuarios
router.post("/usuarios", crearUsuario);

// GET /api/usuarios/:id
router.get("/usuarios/:id", validateObjectId, obtenerUsuario);

// PUT /api/usuarios/:id
router.put("/usuarios/:id", validateObjectId, actualizarUsuario);

// DELETE /api/usuarios/:id
router.delete("/usuarios/:id", validateObjectId, eliminarUsuario);

module.exports = router;