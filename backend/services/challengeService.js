const Challenge = require("../models/Challenge");
const ChallengeProgress = require("../models/ChallengeProgress");
const Lesson = require("../models/Lesson");
const Progress = require("../models/Progress");

const crear = async (data) => {
  return Challenge.create(data);
};

const listarPorLeccion = async (lessonId, userId) => {
  const challenges = await Challenge.find({ lessonId, publicado: true })
    .sort({ orden: 1 })
    .lean();

  if (!userId) return challenges;

  const progress = await ChallengeProgress.find({
    userId,
    challengeId: { $in: challenges.map((c) => c._id) },
  }).lean();

  const map = new Map(progress.map((p) => [p.challengeId.toString(), p]));

  return challenges.map((c) => {
    const p = map.get(c._id.toString());
    return {
      ...c,
      completed: !!p?.completed,
      attempts: p?.attempts || 0,
      lastCorrect: !!p?.lastCorrect,
    };
  });
};

const submit = async ({ challengeId, answer, userId }) => {
  if (!challengeId || !userId) {
    const e = new Error("challengeId y userId son obligatorios");
    e.status = 400;
    throw e;
  }

  // 1) Buscar el reto existente
  const challenge = await Challenge.findById(challengeId).lean();
  if (!challenge) {
    const e = new Error("Reto no existe");
    e.status = 404;
    throw e;
  }

  // 2) Validar respuesta simple (exact match normalizado)
  const normalizedAnswer = (answer || "").trim().toLowerCase();
  const normalizedSolution = (challenge.solucion || "").trim().toLowerCase();
  const correct = normalizedAnswer === normalizedSolution;

  // 3) Guardar progreso por reto
  const doc = await ChallengeProgress.findOneAndUpdate(
    { userId, challengeId },
    {
      $inc: { attempts: 1 },
      $set: {
        lastAnswer: answer || "",
        lastCorrect: correct,
      },
      ...(correct
        ? { $setOnInsert: {}, $set: { completed: true, completedAt: new Date() } }
        : {}),
    },
    { new: true, upsert: true }
  );

  // Si ya estaba completado antes, mantenlo completado
  if (correct && !doc.completed) {
    doc.completed = true;
    doc.completedAt = new Date();
    await doc.save();
  }

  return { correct, attempts: doc.attempts };
    if (correct) {
    const challengeIds = await Challenge.find({
      lessonId: challenge.lessonId,
      publicado: true,
    }).distinct("_id");

    const totalChallenges = challengeIds.length;

    const completedChallenges = await ChallengeProgress.countDocuments({
      userId,
      completed: true,
      challengeId: { $in: challengeIds },
    });

    if (totalChallenges > 0 && completedChallenges >= totalChallenges) {
      await Progress.findOneAndUpdate(
        { userId, lessonId: challenge.lessonId },
        { $setOnInsert: { completedAt: new Date() } },
        { upsert: true, new: true }
      );
    }
  }
};

module.exports = { crear, listarPorLeccion, submit };