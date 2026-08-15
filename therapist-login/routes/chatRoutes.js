const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
  getChats,
  getMessages,
  sendMessage,
} = require("../controllers/chatController");

router.get("/", auth, getChats);

router.get("/:patientId", auth, getMessages);

router.post("/:patientId", auth, sendMessage);

module.exports = router;
