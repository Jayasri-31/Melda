const express = require("express");
const router = express.Router();

const authMiddleware =  require("../TherapistMiddleware/authMiddleware");
const {
  getTherapistProfile,
  updateTherapistProfile,
} = require("../TherapistController/therapistController");

router.get("/profile", authMiddleware, getTherapistProfile);
router.post("/profile", authMiddleware, updateTherapistProfile);

module.exports = router;
