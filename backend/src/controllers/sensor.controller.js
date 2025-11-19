// src/controllers/sensor.controller.js
const SensorReading = require("../models/SensorReading");
const SpikeService = require("../services/spike.service");
const { broadcast } = require("../websocket/sessionWS");

exports.ingest = async (req, res) => {
  try {
    const { sessionId = null, deviceId = null, timestamp = null, value } = req.body;
    if (typeof value !== "number") return res.status(400).json({ error: "value must be number" });

    const reading = new SensorReading({
      sessionId,
      deviceId,
      timestamp: timestamp ? new Date(timestamp) : new Date(),
      rawValue: value
    });
    await reading.save();

    const spike = SpikeService.processSample(sessionId || "global", value, reading.timestamp);

    // broadcast sensor update to WS clients
    broadcast({
      type: "sensor:update",
      payload: { value, sessionId, spike, timestamp: reading.timestamp }
    });

    res.json({ ok: true, spike });
  } catch (err) {
    console.error("ingest error:", err);
    res.status(500).json({ error: "Failed to ingest" });
  }
};
