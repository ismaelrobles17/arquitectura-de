const mongoose = require("mongoose");

const lessonSchema = new mongoose.Schema(
  {
    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true,
      index: true,
    },
    titulo: {
      type: String,
      required: true,
      trim: true,
    },
    contenido: {
      type: String,
      required: true,
    },
    orden: {
      type: Number,
      required: true,
      min: 1,
    },
    publicado: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

// Evita 2 lecciones con el mismo orden dentro del mismo curso
lessonSchema.index({ courseId: 1, orden: 1 }, { unique: true });

module.exports = mongoose.model("Lesson", lessonSchema);