const express = require("express");

const router = express.Router();

const authMiddleware = require("../TherapistMiddleware/authMiddleware");

const { getSessions } = require("../TherapistController/calendarController");

router.get("/sessions", authMiddleware, getSessions);

module.exports = router;
