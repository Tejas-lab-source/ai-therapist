// src/routes/report.routes.js
const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/report.controller");

// POST /report/generate  { sessionId }
router.post("/generate", ctrl.generate);

// GET /report/:id  (report metadata)
router.get("/:id", ctrl.getReport);

module.exports = router;
