const mongoose = require("mongoose");

const challengeSchema = new mongoose.Schema(
{
  lessonId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Lesson",
    required: true
  },

  titulo: {
    type: String,
    required: true
  },

  descripcion: {
    type: String,
    required: true
  },

  tipo: {
    type: String,
    enum: ["codigo", "quiz"],
    default: "codigo"
  },

  starterCode: {
    type: String
  },

  solucion: {
    type: String
  },

  orden: {
    type: Number,
    default: 1
  },

  publicado: {
    type: Boolean,
    default: true
  }

},
{ timestamps: true }
);

module.exports = mongoose.model("Challenge", challengeSchema);