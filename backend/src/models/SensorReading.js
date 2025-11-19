    // src/models/SensorReading.js
const mongoose = require("mongoose");

const SensorReadingSchema = new mongoose.Schema({
  sessionId: { type: String, index: true, default: null },
  deviceId: String,
  timestamp: { type: Date, default: Date.now },
  rawValue: Number,
  meta: mongoose.Schema.Types.Mixed
});

module.exports = mongoose.model("SensorReading", SensorReadingSchema);
