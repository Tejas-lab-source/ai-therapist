// src/app.js
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const path = require("path");

// routes
const sessionRoutes = require("./routes/session.routes");
const sensorRoutes = require("./routes/sensor.routes");
const messageRoutes = require("./routes/message.routes");
const reportRoutes = require("./routes/report.routes");
const healthRoutes = require("./routes/health.routes");

const app = express();

app.use(cors());
app.use(bodyParser.json({ limit: "3mb" }));
app.use(bodyParser.urlencoded({ extended: true }));

app.use("/session", sessionRoutes);
app.use("/sensor", sensorRoutes);
app.use("/message", messageRoutes);
app.use("/report", reportRoutes);
app.use("/health", healthRoutes);

// static reports folder (serve generated PDF reports)
const reportsDir = path.join(__dirname, "static", "reports");
app.use("/reports", express.static(reportsDir));

module.exports = app;
