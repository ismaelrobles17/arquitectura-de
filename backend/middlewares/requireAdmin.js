const AuthUser = require("../models/AuthUser");

const requireAdmin = async (req, res, next) => {
  try {
    const userId = req.user?.sub;
    if (!userId) {
      return res.status(401).json({ ok: false, error: "No autorizado" });
    }

    const user = await AuthUser.findById(userId).select("role");
    if (!user || user.role !== "admin") {
      return res.status(403).json({ ok: false, error: "Solo admin" });
    }

    next();
  } catch (err) {
    next(err);
  }
};

module.exports = requireAdmin;