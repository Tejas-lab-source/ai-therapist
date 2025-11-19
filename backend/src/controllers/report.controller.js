// src/controllers/report.controller.js
const ReportService = require("../services/report.service");
const Report = require("../models/Report");

exports.generate = async (req, res) => {
  try {
    const { sessionId } = req.body;
    if (!sessionId) return res.status(400).json({ error: "sessionId required" });

    const filename = await ReportService.generateSimplePDF(sessionId);
    return res.json({ ok: true, reportUrl: `/reports/${filename}` });
  } catch (err) {
    console.error("generate report err:", err);
    res.status(500).json({ error: "Failed to generate report" });
  }
};

exports.getReport = async (req, res) => {
  try {
    const rec = await Report.findById(req.params.id);
    if (!rec) return res.status(404).json({ error: "Not found" });
    res.json(rec);
  } catch (err) {
    console.error("getReport err:", err);
    res.status(500).json({ error: "Failed to get report" });
  }
};
