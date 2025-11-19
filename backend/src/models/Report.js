// src/models/Report.js
const mongoose = require("mongoose");

const ReportSchema = new mongoose.Schema({
  sessionId: String,
  generatedAt: { type: Date, default: Date.now },
  filePath: String,
  summary: mongoose.Schema.Types.Mixed
});

module.exports = mongoose.model("Report", ReportSchema);
