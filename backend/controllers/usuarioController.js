const Usuario = require("../models/usuario"); // si tu archivo es usuario.js, cambia a ../models/usuario

const listarUsuarios = async (req, res, next) => {
  try {
    const usuarios = await Usuario.find().sort({ createdAt: -1 });
    return res.json({ ok: true, data: usuarios });
  } catch (err) {
    next(err);
  }
};

const crearUsuario = async (req, res, next) => {
  try {
    const { nombre, email } = req.body;

    if (!nombre || !email) {
      return res.status(400).json({
        ok: false,
        mensaje: "nombre y email son obligatorios",
      });
    }

    const nuevo = await Usuario.create({ nombre, email });
    return res.json({ ok: true, data: nuevo });
  } catch (err) {
    next(err);
  }
};

const obtenerUsuario = async (req, res, next) => {
  try {
    const { id } = req.params;

    const usuario = await Usuario.findById(id);
    if (!usuario) {
      return res.status(404).json({ ok: false, mensaje: "Usuario no encontrado" });
    }

    return res.json({ ok: true, data: usuario });
  } catch (err) {
    next(err);
  }
};

const actualizarUsuario = async (req, res, next) => {
  try {
    const { id } = req.params;

    const actualizado = await Usuario.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!actualizado) {
      return res.status(404).json({ ok: false, mensaje: "Usuario no encontrado" });
    }

    return res.json({ ok: true, data: actualizado });
  } catch (err) {
    next(err);
  }
};

const eliminarUsuario = async (req, res, next) => {
  try {
    const { id } = req.params;

    const eliminado = await Usuario.findByIdAndDelete(id);
    if (!eliminado) {
      return res.status(404).json({ ok: false, mensaje: "Usuario no encontrado" });
    }

    return res.json({ ok: true, data: eliminado });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  listarUsuarios,
  crearUsuario,
  obtenerUsuario,
  actualizarUsuario,
  eliminarUsuario,
};