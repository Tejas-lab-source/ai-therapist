// src/models/Message.js
const mongoose = require("mongoose");

const MessageSchema = new mongoose.Schema({
  sessionId: { type: String, index: true, default: null },
  sender: String, // 'user'|'therapist'|'system'
  text: String,
  timestamp: { type: Date, default: Date.now },
  meta: mongoose.Schema.Types.Mixed
});

module.exports = mongoose.model("Message", MessageSchema);
