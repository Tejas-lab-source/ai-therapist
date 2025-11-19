// src/lib/websocket.js
let socket = null;

export function connectWS() {
  if (socket && socket.readyState === WebSocket.OPEN) return socket;

  socket = new WebSocket("ws://localhost:4000/ws/session"); // change URL when backend ready

  socket.onopen = () => {
    console.log("WS Connected");
  };

  socket.onclose = () => {
    console.log("WS Disconnected - retrying in 2s");
    setTimeout(connectWS, 2000);
  };

  socket.onerror = (err) => {
    console.error("WS Error:", err);
  };

  return socket;
}

export function getWS() {
  return socket;
}

export function sendWS(obj) {
  try {
    const s = getWS();
    if (s && s.readyState === WebSocket.OPEN) {
      s.send(JSON.stringify(obj));
    } else {
      console.warn("WS not open, cannot send:", obj);
    }
  } catch (e) {
    console.error("sendWS error:", e);
  }
}
