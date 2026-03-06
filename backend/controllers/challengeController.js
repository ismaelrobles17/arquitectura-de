const challengeService = require("../services/challengeService");

const crear = async (req, res, next) => {
  try {
    const challenge = await challengeService.crear(req.body);
    res.status(201).json({ ok: true, data: challenge });
  } catch (err) {
    next(err);
  }
};

const listarPorLeccion = async (req, res, next) => {
  try {
    const { lessonId } = req.params;
    const userId = req.user?.sub;
    const challenges = await challengeService.listarPorLeccion(lessonId, userId);
    res.json({ ok: true, data: challenges });
  } catch (err) {
    next(err);
  }
};

const submit = async (req, res, next) => {
  try {
    const userId = req.user?.sub;
    const { challengeId, answer } = req.body;

    const result = await challengeService.submit({
      challengeId,
      answer,
      userId,
    });

    res.json({ ok: true, data: result });
  } catch (err) {
    next(err);
  }
};

module.exports = { crear, listarPorLeccion, submit };