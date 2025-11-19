// src/models/TraumaPrediction.js
const mongoose = require("mongoose");

const TraumaSchema = new mongoose.Schema({
  sessionId: { type: String, index: true, default: null },
  predictedAt: { type: Date, default: Date.now },
  traumaProb: Number,
  categories: mongoose.Schema.Types.Mixed,
  severity: Number,
  explanation: mongoose.Schema.Types.Mixed
});

module.exports = mongoose.model("TraumaPrediction", TraumaSchema);
