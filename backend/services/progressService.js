const Progress = require("../models/Progress");
const Lesson = require("../models/Lesson");

const completarLeccion = async ({ userId, lessonId }) => {
  if (!userId || !lessonId) {
    const e = new Error("userId y lessonId son obligatorios");
    e.status = 400;
    throw e;
  }

  // Validar que la lección exista
  const lesson = await Lesson.findById(lessonId);
  if (!lesson) {
    const e = new Error("Lección no existe");
    e.status = 404;
    throw e;
  }

  // upsert: si ya existía, no duplica; si no, la crea
  const progress = await Progress.findOneAndUpdate(
    { userId, lessonId },
    { $setOnInsert: { completedAt: new Date() } },
    { new: true, upsert: true }
  );

  return progress;
};

const progresoPorCurso = async ({ userId, courseId }) => {
  if (!userId || !courseId) {
    const e = new Error("userId y courseId son obligatorios");
    e.status = 400;
    throw e;
  }

  const totalLessons = await Lesson.countDocuments({ courseId });

  const completedLessons = await Progress.countDocuments({
    userId,
    lessonId: { $in: await Lesson.find({ courseId }).distinct("_id") },
  });

  const percent = totalLessons === 0 ? 0 : Math.round((completedLessons / totalLessons) * 100);

  return { courseId, totalLessons, completedLessons, percent };
};
module.exports = { completarLeccion, progresoPorCurso };