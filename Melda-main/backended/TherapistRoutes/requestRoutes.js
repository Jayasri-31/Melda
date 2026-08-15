const express = require("express");

const router = express.Router();

const authMiddleware =  require("../TherapistMiddleware/authMiddleware");

const {
  getRequests,
  sendSlots,
  declineRequest,
} = require("../TherapistController/requestController");

router.get("/", authMiddleware, getRequests);

router.post("/:id/send-slots", authMiddleware, sendSlots);

router.post("/:id/decline", authMiddleware, declineRequest);

module.exports = router;
