// src/models/Session.js
const mongoose = require("mongoose");

const SessionSchema = new mongoose.Schema({
  sessionId: { type: String, index: true, unique: true },
  startedAt: Date,
  endedAt: Date,
  status: String,
  metadata: mongoose.Schema.Types.Mixed
});

module.exports = mongoose.model("Session", SessionSchema);
