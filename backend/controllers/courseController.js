const courseService = require("../services/courseService");
const lessonService = require("../services/lessonService");

const crear = async (req, res, next) => {
  try {
    const { titulo, descripcion, nivel, publicado } = req.body ?? {};
    const course = await courseService.crearCurso({ titulo, descripcion, nivel, publicado });
    res.status(201).json({ ok: true, data: course });
  } catch (err) {
    next(err);
  }
};

const listar = async (req, res, next) => {
  try {
    const { nivel, publicado } = req.query;

    const courses = await courseService.listarCursos({
      nivel,
      publicado: publicado === undefined ? undefined : publicado === "true",
    });

    res.json({ ok: true, data: courses });
  } catch (err) {
    next(err);
  }
};

const obtenerPorId = async (req, res, next) => {
  try {
    const { id } = req.params;
    const course = await courseService.obtenerCursoPorId(id);
    res.json({ ok: true, data: course });
  } catch (err) {
    next(err);
  }
};

const listarLeccionesDelCurso = async (req, res, next) => {
  try {
    const { courseId } = req.params;

const lessons = await lessonService.listarLeccionesConEstado({
  courseId,
  userId: "000000000000000000000001",
});
res.json({ ok: true, data: lessons });

  } catch (err) {
    next(err);
  }
};

const mapa = async (req, res, next) => {
  try {
    const { publicado } = req.query;
    const data = await courseService.mapaCursos({
      publicado: publicado === undefined ? undefined : publicado === "true",
    });
    res.json({ ok: true, data });
  } catch (err) {
    next(err);
  }
};
const mapaConProgreso = async (req, res, next) => {
  try {
    const userId = req.user?.sub;
    const { publicado } = req.query;

    const data = await courseService.mapaCursosConProgreso({
      userId,
      publicado: publicado === undefined ? undefined : publicado === "true",
    });

    res.json({ ok: true, data });
  } catch (err) {
    next(err);
  }
};
module.exports = {
  crear,
  listar,
  obtenerPorId,
  listarLeccionesDelCurso,
  mapa,
  mapaConProgreso,
};