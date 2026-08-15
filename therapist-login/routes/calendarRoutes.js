const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const { getSessions } = require("../controllers/calendarController");

router.get("/sessions", authMiddleware, getSessions);

module.exports = router;
