const Lesson = require("../models/Lesson");
const Course = require("../models/Course");
const Progress = require("../models/Progress");

const crearLeccion = async ({ courseId, titulo, contenido, orden, publicado }) => {
  if (!courseId || !titulo || !contenido || !orden) {
    const e = new Error("courseId, titulo, contenido y orden son obligatorios");
    e.status = 400;
    throw e;
  }

  const course = await Course.findById(courseId);
  if (!course) {
    const e = new Error("Curso no existe");
    e.status = 404;
    throw e;
  }

  const lesson = await Lesson.create({
    courseId,
    titulo: String(titulo).trim(),
    contenido: String(contenido),
    orden: Number(orden),
    publicado: Boolean(publicado),
  });

  return lesson;
};

const listarLeccionesPorCurso = async (courseId) => {
  if (!courseId) {
    const e = new Error("courseId es obligatorio");
    e.status = 400;
    throw e;
  }

  return Lesson.find({ courseId }).sort({ orden: 1 });
};

const listarLeccionesConEstado = async ({ courseId, userId }) => {
  if (!courseId || !userId) {
    const e = new Error("courseId y userId son obligatorios");
    e.status = 400;
    throw e;
  }

  const lessons = await Lesson.find({ courseId }).sort({ orden: 1 });

  const lessonIds = lessons.map((l) => l._id);

  const completed = await Progress.find({ userId, lessonId: { $in: lessonIds } })
    .select("lessonId")
    .lean();

  const completedSet = new Set(completed.map((p) => String(p.lessonId)));

  // Regla de desbloqueo:
  // - orden 1 siempre unlocked
  // - orden N unlocked si orden N-1 completed
  let prevCompleted = true;

  const result = lessons.map((l) => {
    const isCompleted = completedSet.has(String(l._id));
    const locked = l.orden === 1 ? false : !prevCompleted;

    // para la siguiente iteración: "prev" es la lección actual
    prevCompleted = isCompleted;

    return {
      _id: l._id,
      courseId: l.courseId,
      titulo: l.titulo,
      orden: l.orden,
      publicado: l.publicado,
      completed: isCompleted,
      locked,
    };
  });

  return result;
};

const obtenerLeccionSegura = async ({ lessonId, userId }) => {
  if (!lessonId || !userId) {
    const e = new Error("lessonId y userId son obligatorios");
    e.status = 400;
    throw e;
  }

  const lesson = await Lesson.findById(lessonId).lean();
  if (!lesson) {
    const e = new Error("Lección no existe");
    e.status = 404;
    throw e;
  }

  const course = await Course.findById(lesson.courseId).lean();
  if (!course) {
    const e = new Error("Curso no existe");
    e.status = 404;
    throw e;
  }

  // ✅ 1) Regla de curso (v2): intermedio requiere principiante 100%; avanzado requiere intermedio 100%
  const percentCurso = async (courseId) => {
    const ids = await Lesson.find({ courseId }).distinct("_id");
    const total = ids.length;
    if (total === 0) return 0;

    const completed = await Progress.countDocuments({
      userId,
      lessonId: { $in: ids },
    });

    return Math.round((completed / total) * 100);
  };

  const ultimoCursoDelNivel = async (nivel) => {
    return Course.findOne({ nivel }).sort({ orden: -1 }).lean();
  };

  if (course.nivel === "intermedio") {
    const lastP = await ultimoCursoDelNivel("principiante");
    if (lastP) {
      const p = await percentCurso(lastP._id);
      if (p !== 100) {
        const e = new Error("Contenido bloqueado");
        e.status = 403;
        throw e;
      }
    }
  }

  if (course.nivel === "avanzado") {
    const lastI = await ultimoCursoDelNivel("intermedio");
    if (lastI) {
      const p = await percentCurso(lastI._id);
      if (p !== 100) {
        const e = new Error("Contenido bloqueado");
        e.status = 403;
        throw e;
      }
    }
  }

  // ✅ 2) Regla dentro del nivel: curso N requiere que el curso N-1 esté al 100%
  if (course.orden > 1) {
    const prevCourse = await Course.findOne({ nivel: course.nivel, orden: course.orden - 1 }).lean();
    if (prevCourse) {
      const p = await percentCurso(prevCourse._id);
      if (p !== 100) {
        const e = new Error("Contenido bloqueado");
        e.status = 403;
        throw e;
      }
    }
  }

  // ✅ 3) Regla de lecciones: lección 1 libre; lección N requiere completar N-1
  if (lesson.orden > 1) {
    const prevLesson = await Lesson.findOne({
      courseId: lesson.courseId,
      orden: lesson.orden - 1,
    }).lean();

    if (!prevLesson) {
      const e = new Error("Estructura de curso inválida (falta lección previa)");
      e.status = 400;
      throw e;
    }

    const prevDone = await Progress.exists({ userId, lessonId: prevLesson._id });
    if (!prevDone) {
      const e = new Error("Contenido bloqueado");
      e.status = 403;
      throw e;
    }
  }

  return lesson;
};

const obtenerPorId = async (lessonId) => {
  if (!lessonId) {
    const e = new Error("lessonId es obligatorio");
    e.status = 400;
    throw e;
  }

  const lesson = await Lesson.findById(lessonId);
  if (!lesson) {
    const e = new Error("Lección no existe");
    e.status = 404;
    throw e;
  }

  return lesson;
};

module.exports = {
  crearLeccion,
  listarLeccionesPorCurso,
  listarLeccionesConEstado,
  obtenerLeccionSegura,
  obtenerPorId,
};
