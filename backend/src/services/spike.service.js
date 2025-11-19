// src/services/spike.service.js
const StressEvent = require("../models/StressEvent");

// in-memory per-key state
const state = {};

function processSample(key = "global", value = 0, timestamp = new Date()) {
  if (!state[key]) {
    state[key] = {
      ewma: value,
      alpha: 0.05,
      window: [value],
      std: 0.0001,
      lastSpikeAt: null
    };
    return null;
  }

  const s = state[key];
  s.ewma = s.alpha * value + (1 - s.alpha) * s.ewma;

  s.window.push(value);
  if (s.window.length > 100) s.window.shift();

  const mean = s.window.reduce((a, b) => a + b, 0) / s.window.length;
  const variance = s.window.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / s.window.length;
  s.std = Math.sqrt(variance || 1e-6);

  const z = (value - s.ewma) / (s.std || 1);

  const Z_THRESHOLD = 3.0;

  if (Math.abs(z) >= Z_THRESHOLD) {
    const spike = {
      sessionId: key === "global" ? null : key,
      onset: timestamp,
      peakTime: timestamp,
      durationMs: 0,
      magnitude: Math.abs(value - s.ewma),
      confidence: Math.min(1, Math.abs(z) / 6)
    };

    // persist event (fire and forget)
    const ev = new StressEvent({
      sessionId: spike.sessionId,
      onset: spike.onset,
      peakTime: spike.peakTime,
      durationMs: spike.durationMs,
      magnitude: spike.magnitude,
      confidence: spike.confidence,
      payload: { z, ewma: s.ewma, std: s.std }
    });
    ev.save().catch((e) => console.error("save StressEvent err", e));

    s.lastSpikeAt = timestamp;
    return spike;
  }

  return null;
}

module.exports = { processSample };
