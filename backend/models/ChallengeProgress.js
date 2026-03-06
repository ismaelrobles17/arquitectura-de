const mongoose = require("mongoose");

const challengeProgressSchema = new mongoose.Schema(
{
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "AuthUser",
    required: true,
    index: true
  },

  challengeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Challenge",
    required: true,
    index: true
  },

  attempts: {
    type: Number,
    default: 0
  },

  completed: {
    type: Boolean,
    default: false
  },

  lastAnswer: {
    type: String,
    default: ""
  },

  lastCorrect: {
    type: Boolean,
    default: false
  },

  completedAt: {
    type: Date,
    default: null
  }
},
{ timestamps: true }
);

challengeProgressSchema.index(
{ userId: 1, challengeId: 1 },
{ unique: true }
);

module.exports = mongoose.model("ChallengeProgress", challengeProgressSchema);