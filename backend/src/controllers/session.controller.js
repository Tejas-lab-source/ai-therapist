// src/controllers/session.controller.js
const { v4: uuidv4 } = require("uuid");
const Session = require("../models/Session");
const ReportService = require("../services/report.service");

exports.startSession = async (req, res) => {
  try {
    const sessionId = uuidv4();
    const session = new Session({
      sessionId,
      startedAt: new Date(),
      status: "active",
      metadata: req.body.metadata || {}
    });
    await session.save();
    return res.json({ ok: true, sessionId });
  } catch (err) {
    console.error("startSession error:", err);
    return res.status(500).json({ error: "Failed to start session" });
  }
};

exports.endSession = async (req, res) => {
  try {
    const sessionId = req.params.id;
    const session = await Session.findOne({ sessionId });
    if (!session) return res.status(404).json({ error: "Session not found" });

    session.endedAt = new Date();
    session.status = "ended";
    await session.save();

    // generate report PDF (async) and return path
    const filename = await ReportService.generateSimplePDF(sessionId);
    return res.json({ ok: true, reportUrl: `/reports/${filename}` });
  } catch (err) {
    console.error("endSession error:", err);
    return res.status(500).json({ error: "Failed to end session" });
  }
};

exports.getSession = async (req, res) => {
  try {
    const session = await Session.findOne({ sessionId: req.params.id });
    if (!session) return res.status(404).json({ error: "Not found" });
    res.json(session);
  } catch (err) {
    console.error("getSession err:", err);
    res.status(500).json({ error: "Failed to get session" });
  }
};
