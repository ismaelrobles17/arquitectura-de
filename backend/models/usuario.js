const mongoose = require("mongoose");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const usuarioSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: [true, "nombre es requerido"],
      minlength: [2, "nombre debe tener al menos 2 caracteres"],
      trim: true
    },
    email: {
      type: String,
      required: [true, "email es requerido"],
      unique: true,
      lowercase: true,
      trim: true,
      validate: {
        validator: (v) => emailRegex.test(v),
        message: "email no es válido"
      }
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Usuario", usuarioSchema);