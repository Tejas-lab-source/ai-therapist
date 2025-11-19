// src/services/report.service.js
const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");
const Message = require("../models/Message");
const SensorReading = require("../models/SensorReading");
const Report = require("../models/Report");

const reportsDir = path.join(__dirname, "..", "static", "reports");
if (!fs.existsSync(reportsDir)) fs.mkdirSync(reportsDir, { recursive: true });

async function generateSimplePDF(sessionId) {
  const doc = new PDFDocument({ margin: 40 });
  const filename = `${sessionId || "session"}-${Date.now()}.pdf`;
  const outPath = path.join(reportsDir, filename);
  const stream = fs.createWriteStream(outPath);
  doc.pipe(stream);

  doc.fontSize(18).text("AI Therapist - Session Report", { align: "center" });
  doc.moveDown();
  doc.fontSize(12).text(`Session ID: ${sessionId}`);
  doc.text(`Generated at: ${new Date().toISOString()}`);
  doc.moveDown();

  // transcript - last 300 messages
  const messages = await Message.find({ sessionId }).sort({ timestamp: 1 }).limit(1000);
  doc.fontSize(14).text("Transcript", { underline: true });
  doc.moveDown(0.3);
  messages.forEach((m) => {
    const time = m.timestamp ? m.timestamp.toISOString() : "";
    doc.fontSize(10).text(`[${time}] ${m.sender.toUpperCase()}: ${m.text}`);
  });

  doc.addPage();
  doc.fontSize(14).text("Recent Sensor Readings", { underline: true });
  const readings = await SensorReading.find({ sessionId }).sort({ timestamp: -1 }).limit(500);
  readings.forEach((r) => {
    const time = r.timestamp ? r.timestamp.toISOString() : "";
    doc.fontSize(10).text(`${time} -> ${r.rawValue}`);
  });

  doc.end();

  return new Promise((resolve, reject) => {
    stream.on("finish", async () => {
      const rep = new Report({ sessionId, filePath: filename, summary: { messages: messages.length, readings: readings.length } });
      await rep.save().catch((e) => console.error("save report err", e));
      resolve(filename);
    });
    stream.on("error", reject);
  });
}

module.exports = { generateSimplePDF };
