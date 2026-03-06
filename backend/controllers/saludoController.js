const saludo = (req, res) => {
  res.send("Hola desde Arquitectura Dev 🚀");
};

const saludoPost = (req, res) => {
  res.send("Saludo POST recibido");
};

module.exports = {
  saludo,
  saludoPost
};