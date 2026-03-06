const mongoose = require("mongoose");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const authUserSchema = new mongoose.Schema(
  {
    nombre: { type: String, required: true, trim: true, minlength: 2 },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      validate: { validator: (v) => emailRegex.test(v), message: "email no es válido" }
    },
    passwordHash: { type: String, required: true, select: false },

role: {
  type: String,
  enum: ["admin", "student"],
  default: "student",
}
    
  },
  { timestamps: true }
);

module.exports = mongoose.model("AuthUser", authUserSchema);