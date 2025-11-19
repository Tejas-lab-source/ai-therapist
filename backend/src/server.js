// src/server.js
const http = require("http");
const app = require("./app");
const { connectDB } = require("./config/db");
const { initWebsocket } = require("./websocket/sessionWS");
const { PORT, WS_PATH } = require("./config/env");

async function start() {
//   await connectDB();

  const server = http.createServer(app);

  // initialize websocket on same server
  initWebsocket(server, WS_PATH);

  server.listen(PORT, () => {
    console.log(`HTTP server listening on http://localhost:${PORT}`);
    console.log(`WS endpoint path: ${WS_PATH}`);
  });
}

start().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
