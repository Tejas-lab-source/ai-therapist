// src/models/StressEvent.js
const mongoose = require("mongoose");

const StressEventSchema = new mongoose.Schema({
  sessionId: { type: String, index: true, default: null },
  onset: Date,
  peakTime: Date,
  durationMs: Number,
  magnitude: Number,
  confidence: Number,
  payload: mongoose.Schema.Types.Mixed
});

module.exports = mongoose.model("StressEvent", StressEventSchema);
