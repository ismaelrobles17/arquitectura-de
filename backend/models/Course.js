const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
  {
    titulo: {
      type: String,
      required: true,
      trim: true,
    },

    descripcion: {
      type: String,
      default: "",
    },

    nivel: {
      type: String,
      enum: ["principiante", "intermedio", "avanzado"],
      required: true,
    },

    publicado: {
      type: Boolean,
      default: false,
    },

    orden: {
      type: Number,
      default: 1,
    },
  },
  {
    timestamps: true,
  }
);

// índice para ordenar cursos dentro de cada nivel
courseSchema.index({ nivel: 1, orden: 1 }, { unique: true });

module.exports = mongoose.model("Course", courseSchema);