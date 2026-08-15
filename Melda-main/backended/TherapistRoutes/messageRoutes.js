const express = require("express");

const router = express.Router();

const {
  getMessages,
  sendMessage,
} = require("../TherapistController/messageController");

const authMiddleware =  require("../TherapistMiddleware/authMiddleware");

router.get("/:patientId", authMiddleware, getMessages);

router.post("/", authMiddleware, sendMessage);

module.exports = router;
