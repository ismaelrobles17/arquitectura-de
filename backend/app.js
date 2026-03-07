const express = require("express");
const cors = require("cors");
const challengeRoutes = require("./routes/challengeRoutes");

const authRoutes = require("./routes/authRoutes");
const usuarioRoutes = require("./routes/usuarioRoutes"); // si lo usas
const saludoRoutes = require("./routes/saludoRoutes");   // si lo usas
const courseRoutes = require("./routes/courseRoutes");
const lessonRoutes = require("./routes/lessonRoutes");
const progressRoutes = require("./routes/progressRoutes");

const errorHandler = require("./middlewares/errorHandler");

const app = express();

app.use(cors());
app.use(express.json()); // ✅ para leer req.body
app.get("/", (req, res) => {
  res.json({
    api: "Arquitectura Dev API",
    status: "running",
    version: "1.0"
  });
});

// ✅ Rutas
app.use("/api/auth", authRoutes);
app.use("/api/usuarios", usuarioRoutes);
app.use("/api/saludo", saludoRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/lessons", lessonRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/challenges", challengeRoutes);

// ✅ Error handler siempre al final
app.use(errorHandler);

module.exports = app;