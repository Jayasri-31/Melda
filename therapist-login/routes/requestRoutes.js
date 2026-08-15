const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  getRequests,
  sendSlots,
  declineRequest,
} = require("../controllers/requestController");

router.get("/", authMiddleware, getRequests);

router.post("/:id/send-slots", authMiddleware, sendSlots);

router.post("/:id/decline", authMiddleware, declineRequest);

module.exports = router;
