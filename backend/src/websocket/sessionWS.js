// src/websocket/sessionWS.js
const WebSocket = require("ws");
const Message = require("../models/Message");
const ML = require("../services/emotion.service"); // simple ML stub service
const { v4: uuidv4 } = require("uuid");

let wss = null;

function initWebsocket(server, path = "/ws/session") {
  wss = new WebSocket.Server({ server, path });

  wss.on("connection", (ws, req) => {
    console.log("WS connection established");

    ws.on("message", async (raw) => {
      try {
        const data = JSON.parse(raw);
        await handleIncoming(ws, data);
      } catch (err) {
        console.error("WS parse/handler error:", err);
      }
    });

    ws.on("close", () => {
      console.log("WS client disconnected");
    });

    ws.on("error", (err) => {
      console.error("WS client error:", err);
    });
  });
}

async function handleIncoming(ws, data) {
  // Expected messages:
  // { type: "message:user", payload: { text, sessionId, timestamp } }
  // { type: "ping" }
  if (!data || !data.type) return;

  if (data.type === "ping") {
    ws.send(JSON.stringify({ type: "pong" }));
    return;
  }

  if (data.type === "message:user") {
    const p = data.payload || {};
    const text = (p.text || "").toString();
    const sessionId = p.sessionId || null;
    const ts = p.timestamp ? new Date(p.timestamp) : new Date();

    // Save user message
    const msg = new Message({ sessionId, sender: "user", text, timestamp: ts });
    await msg.save().catch((e) => console.error("save user message err", e));

    // Predict emotion (stub) and generate therapist reply (stub)
    const emotion = await ML.predictEmotion(text);
    const reply = await ML.generateTherapistReply(text, emotion);

    // Save therapist message
    const botMsg = new Message({ sessionId, sender: "therapist", text: reply, timestamp: new Date() });
    await botMsg.save().catch((e) => console.error("save bot message err", e));

    // Broadcast therapist message to all WS clients (Option A: global)
    broadcast({
      type: "message:bot",
      payload: { text: reply, sessionId, emotion }
    });
    return;
  }

  // other message types can be handled here
}

function broadcast(obj) {
  if (!wss) return;
  const str = JSON.stringify(obj);
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) client.send(str);
  });
}

module.exports = { initWebsocket, broadcast };
