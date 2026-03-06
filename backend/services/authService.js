const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const AuthUser = require("../models/AuthUser");

const register = async ({ name, email, password }) => {
  if (!name || !email || !password) {
    const e = new Error("name, email y password son obligatorios");
    e.status = 400;
    throw e;
  }
  if (String(password).length < 8) {
    const e = new Error("password debe tener mínimo 8 caracteres");
    e.status = 400;
    throw e;
  }

  const emailNorm = String(email).toLowerCase().trim();

  const exists = await AuthUser.findOne({ email: emailNorm });
  if (exists) {
    const e = new Error("Ese email ya está registrado");
    e.status = 409;
    throw e;
  }

  const passwordHash = await bcrypt.hash(String(password), 10);

  const user = await AuthUser.create({
  nombre: String(name).trim(),
  email: emailNorm,
  passwordHash,
});

  const token = jwt.sign(
    { sub: user._id.toString(), email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
  );

  const userObj = user.toObject();
  delete userObj.passwordHash;

  return { user: userObj, token };
};

const login = async ({ email, password }) => {
  if (!email || !password) {
    const e = new Error("email y password son obligatorios");
    e.status = 400;
    throw e;
  }

  const user = await AuthUser.findOne({ email: String(email).toLowerCase().trim() }).select(
    "+passwordHash"
  );
  if (!user) {
    const e = new Error("Credenciales inválidas");
    e.status = 401;
    throw e;
  }

  const ok = await bcrypt.compare(String(password), user.passwordHash);
  if (!ok) {
    const e = new Error("Credenciales inválidas");
    e.status = 401;
    throw e;
  }

  const token = jwt.sign(
    { sub: user._id.toString(), email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
  );

  const userObj = user.toObject();
  delete userObj.passwordHash;

  return { user: userObj, token };
};
const me = async (userId) => {
  const user = await AuthUser.findById(userId);
  if (!user) {
    const e = new Error("Usuario no existe");
    e.status = 404;
    throw e;
  }

  const userObj = user.toObject();
  delete userObj.passwordHash;

  return userObj;
};
module.exports = { register, login, me };