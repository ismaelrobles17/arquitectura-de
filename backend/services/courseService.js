const Course = require("../models/Course");
const Lesson = require("../models/Lesson");
const Progress = require("../models/Progress");

const crearCurso = async ({ titulo, descripcion, nivel, publicado }) => {
  if (!titulo || !descripcion) {
    const e = new Error("titulo y descripcion son obligatorios");
    e.status = 400;
    throw e;
  }

  const course = await Course.create({
    titulo: String(titulo).trim(),
    descripcion: String(descripcion).trim(),
    nivel: nivel || "principiante",
    publicado: Boolean(publicado),
  });

  return course;
};

const listarCursos = async ({ nivel, publicado } = {}) => {
  const query = {};
  if (nivel) query.nivel = nivel;
  if (publicado !== undefined) query.publicado = publicado;

  return Course.find(query).sort({ createdAt: -1 });
};

const obtenerCursoPorId = async (id) => {
  const course = await Course.findById(id);
  if (!course) {
    const e = new Error("Curso no encontrado");
    e.status = 404;
    throw e;
  }
  return course;
};

const mapaCursos = async ({ publicado } = {}) => {
  const query = {};
  if (publicado !== undefined) query.publicado = publicado;

  const courses = await Course.find(query).sort({ nivel: 1, orden: 1 });

  const map = { principiante: [], intermedio: [], avanzado: [] };
  for (const c of courses) {
    map[c.nivel] = map[c.nivel] || [];
    map[c.nivel].push(c);
  }

  return map;
};

const mapaCursosConProgreso = async ({ userId, publicado } = {}) => {
  if (!userId) {
    const e = new Error("userId es obligatorio");
    e.status = 400;
    throw e;
  }

  const query = {};
  if (publicado !== undefined) query.publicado = publicado;

  const courses = await Course.find(query).sort({ nivel: 1, orden: 1 }).lean();

  const courseIds = courses.map((c) => c._id);

  const lessons = await Lesson.find({ courseId: { $in: courseIds } })
    .select("_id courseId")
    .lean();

  const lessonIdsByCourse = new Map();
  for (const l of lessons) {
    const key = String(l.courseId);
    if (!lessonIdsByCourse.has(key)) lessonIdsByCourse.set(key, []);
    lessonIdsByCourse.get(key).push(String(l._id));
  }

  const allLessonIds = lessons.map((l) => l._id);

  const progress = await Progress.find({ userId, lessonId: { $in: allLessonIds } })
    .select("lessonId")
    .lean();

  const completedSet = new Set(progress.map((p) => String(p.lessonId)));

  const map = { principiante: [], intermedio: [], avanzado: [] };

  for (const c of courses) {
    const ids = lessonIdsByCourse.get(String(c._id)) || [];
    const totalLessons = ids.length;
    const completedLessons = ids.filter((id) => completedSet.has(id)).length;
    const percent = totalLessons === 0 ? 0 : Math.round((completedLessons / totalLessons) * 100);

    map[c.nivel].push({
      ...c,
      totalLessons,
      completedLessons,
      percent,
      locked: false, // se calcula abajo
    });
  }

  // Desbloqueo por nivel: curso 1 abierto, curso N depende del N-1 al 100%
  for (const nivel of Object.keys(map)) {
    const arr = map[nivel];
    for (let i = 0; i < arr.length; i++) {
      if (i === 0) arr[i].locked = false;
      else arr[i].locked = arr[i - 1].percent !== 100;
    }
  }
  // Bloqueo entre niveles (v2)
  const lastPrincipiante = map.principiante[map.principiante.length - 1];
  const lastIntermedio = map.intermedio[map.intermedio.length - 1];

  const intermedioEnabled = !lastPrincipiante || lastPrincipiante.percent === 100;
  const avanzadoEnabled = !lastIntermedio || lastIntermedio.percent === 100;

  if (!intermedioEnabled) {
    map.intermedio = map.intermedio.map((c) => ({ ...c, locked: true }));
  }

  if (!avanzadoEnabled) {
    map.avanzado = map.avanzado.map((c) => ({ ...c, locked: true }));
  }
  return map;
};

module.exports = { crearCurso, listarCursos, obtenerCursoPorId, mapaCursos, mapaCursosConProgreso };