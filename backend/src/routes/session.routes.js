// src/routes/session.routes.js
const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/session.controller");

// POST /session/start
router.post("/start", ctrl.startSession);

// POST /session/:id/end
router.post("/:id/end", ctrl.endSession);

// GET /session/:id
router.get("/:id", ctrl.getSession);

module.exports = router;
