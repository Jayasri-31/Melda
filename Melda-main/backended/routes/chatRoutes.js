const express = require("express");
const router = express.Router();
const chatController = require("../controllers/chatController");
const authMiddleware = require("../middleware/authMiddleware");
router.use(authMiddleware);
// create chat

console.log("🔥 chatRoutes loaded");
router.post("/create", chatController.createChat);

// send message
router.post("/message", chatController.sendMessage);

// get messages
router.get("/messages/:chatId", chatController.getMessages);
router.delete("/delete/:chatId", chatController.deleteChat);
router.post("/rename", chatController.renameChat);
router.get("/list", chatController.getChats);
module.exports = router;