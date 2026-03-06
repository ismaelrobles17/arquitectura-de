const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  try {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;

    if (!token) return res.status(401).json({ ok: false, error: "No autorizado" });

    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = payload; // { sub }
    next();
  } catch {
    return res.status(401).json({ ok: false, error: "Token inválido" });
  }
};