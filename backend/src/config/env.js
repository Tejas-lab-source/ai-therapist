// src/config/env.js
module.exports = {
  PORT: process.env.PORT || 4000,
  MONGODB_URI: process.env.MONGODB_URI || "mongodb://localhost:27017/ai_therapist",
  WS_PATH: process.env.WS_PATH || "/ws/session",
  REPORTS_DIR: process.env.REPORTS_DIR || `${__dirname}/../static/reports`
};
