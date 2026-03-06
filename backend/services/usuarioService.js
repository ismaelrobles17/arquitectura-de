const Usuario = require("../models/Usuario");

const crearUsuario = async ({ nombre, email }) => {
  const usuario = await Usuario.create({ nombre, email });
  return usuario;
};

const listarUsuarios = async () => {
  return await Usuario.find();
};

const obtenerUsuario = async (id) => {
  return await Usuario.findById(id);
};

const eliminarUsuario = async (id) => {
  return await Usuario.findByIdAndDelete(id);
};

module.exports = {
  crearUsuario,
  listarUsuarios,
  obtenerUsuario,
  eliminarUsuario
};