const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const {
  getTherapistProfile,
  updateTherapistProfile,
} = require("../controllers/therapistController");

router.get("/profile", authMiddleware, getTherapistProfile);
router.post("/profile", authMiddleware, updateTherapistProfile);

module.exports = router;
