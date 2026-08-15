const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const userChatController = require("../controllers/therapistChatController");

/*
-----------------------------------
GET ALL CHATS
-----------------------------------
*/console.log("route therpist chat");
router.get(
  "/all",
  authMiddleware,
  userChatController.getChats
);
/*
-----------------------------------
GET MESSAGES
-----------------------------------
*/
router.get(
  "/:therapistId",
  authMiddleware,
  userChatController.getMessages
);

/*
-----------------------------------
SEND MESSAGE
-----------------------------------
*/
router.post(
  "/send/:therapistId",
  authMiddleware,
  userChatController.sendMessage
);

module.exports = router;