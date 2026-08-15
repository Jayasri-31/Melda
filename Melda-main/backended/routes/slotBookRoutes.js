const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  createRequest,        // ⭐ MISSING EARLIER
  getMyRequests,
  getSlots,
  confirmPayment,
  getMySessions,
} = require("../controllers/slotBookingController");

// 1. Create request (SELECT THERAPIST)
router.post("/request", authMiddleware, createRequest);

// 2. My requests
router.get("/requests", authMiddleware, getMyRequests);

// 3. Get slots
router.get("/requests/:id/slots", authMiddleware, getSlots);

// 4. Confirm slot (mock payment)
router.post("/confirm-payment", authMiddleware, confirmPayment);

// 5. My sessions
router.get("/sessions", authMiddleware, getMySessions);

module.exports = router;