// src/routes/message.routes.js
const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/message.controller");

router.post("/send", ctrl.sendMessage);

module.exports = router;
