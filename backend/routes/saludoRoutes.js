const express = require("express");
const router = express.Router();

const { saludo, saludoPost } = require("../controllers/saludoController");

router.get("/saludo", saludo);
router.post("/saludo", saludoPost);

module.exports = router;