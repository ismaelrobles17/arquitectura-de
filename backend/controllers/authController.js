const authService = require("../services/authService");
const AuthUser = require("../models/AuthUser");

const register = async (req, res, next) => {
  try {
    const { name, nombre, email, password } = req.body ?? {};
const result = await authService.register({ name: name ?? nombre, email, password });
    res.status(201).json({ ok: true, data: { user: result.user, token: result.token } });
  } catch (err) {
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body ?? {};
    const result = await authService.login({ email, password });
    res.json({ ok: true, data: { user: result.user, token: result.token } });
  } catch (err) {
    next(err);
  }
};

const me = async (req, res, next) => {
  try {
    const user = await authService.me(req.user.sub);
    res.json({ ok: true, data: user });
  } catch (err) {
    next(err);
  }
};
const makeAdmin = async (req, res, next) => {
  try {
    const secret = req.headers["x-admin-secret"];
    if (!secret || secret !== process.env.ADMIN_SECRET) {
      return res.status(403).json({ ok: false, error: "Secreto inválido" });
    }

    const userId = req.user?.sub;
    await AuthUser.findByIdAndUpdate(userId, { role: "admin" });

    res.json({ ok: true, data: { role: "admin" } });
  } catch (err) {
    next(err);
  }
};
module.exports = { register, login, me, makeAdmin };