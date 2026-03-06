const progressService = require("../services/progressService");

const completar = async (req, res, next) => {
  try {
    const { lessonId, userId } = req.body ?? {};

    const progress = await progressService.completarLeccion({ userId, lessonId });
    res.status(201).json({ ok: true, data: progress });
  } catch (err) {
    next(err);
  }
};

const progresoCurso = async (req, res, next) => {
  try {
    const userId = req.user?.sub;
    const { courseId } = req.params;

    const result = await progressService.progresoPorCurso({ userId, courseId });
    res.json({ ok: true, data: result });
  } catch (err) {
    next(err);
  }
};
module.exports = { completar, progresoCurso };