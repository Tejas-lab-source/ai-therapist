// src/controllers/message.controller.js
const Message = require("../models/Message");
const { broadcast } = require("../websocket/sessionWS");

exports.sendMessage = async (req, res) => {
  try {
    const { sender = "system", text = "", sessionId = null } = req.body;
    const msg = new Message({ sessionId, sender, text, timestamp: new Date() });
    await msg.save();

    broadcast({ type: sender === "user" ? "message:user" : "message:bot", payload: { sender, text, sessionId } });

    res.json({ ok: true });
  } catch (err) {
    console.error("sendMessage error:", err);
    res.status(500).json({ error: "Failed to send message" });
  }
};
