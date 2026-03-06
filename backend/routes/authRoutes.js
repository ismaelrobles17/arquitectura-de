const express = require("express");
const router = express.Router();

const { register, login, me, makeAdmin } = require("../controllers/authController");
const authMiddleware = require("../middlewares/authMiddleware");

router.post("/register", register);
router.post("/login", login);
router.get("/me", authMiddleware, me);
router.post("/make-admin", authMiddleware, makeAdmin);

module.exports = router;