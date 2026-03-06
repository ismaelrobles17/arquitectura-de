const express = require("express");

const saludoRoutes = require("./routes/saludoRoutes");
const usuarioRoutes = require("./routes/usuarioRoutes");

const app = express();

app.use(express.json());

app.use("/api", saludoRoutes);
app.use("/api", usuarioRoutes);

app.listen(3000, () => {
  console.log("Servidor Express corriendo en http://localhost:3000");
});