module.exports = (err, req, res, next) => {
  const status = err.status || 500;

  res.status(status).json({
    ok: false,
    mensaje: err.message || "Error interno"
  });
};