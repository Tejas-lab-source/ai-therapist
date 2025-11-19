// src/routes/sensor.routes.js
const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/sensor.controller");

// POST /sensor/ingest
router.post("/ingest", ctrl.ingest);

module.exports = router;
