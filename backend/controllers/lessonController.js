const lessonService = require("../services/lessonService");

const crear = async (req, res, next) => {
  try {
    const { courseId, titulo, contenido, orden, publicado } = req.body ?? {};
    const lesson = await lessonService.crearLeccion({
      courseId,
      titulo,
      contenido,
      orden,
      publicado,
    });
    res.status(201).json({ ok: true, data: lesson });
  } catch (err) {
    next(err);
  }
};

const listarPorCurso = async (req, res, next) => {
  try {
    const { courseId } = req.params;
    const lessons = await lessonService.listarLeccionesPorCurso(courseId);
    res.json({ ok: true, data: lessons });
  } catch (err) {
    next(err);
  }
};
const obtenerSegura = async (req, res, next) => {
  try {
    const { id } = req.params;

    const lesson = await lessonService.obtenerPorId(id);

    res.json({ ok: true, data: lesson });
  } catch (err) {
    next(err);
  }
};
module.exports = { crear, listarPorCurso, obtenerSegura };