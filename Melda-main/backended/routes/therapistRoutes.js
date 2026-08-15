const express = require("express");
const router = express.Router();

const therapistController = require("../controllers/therapistController");

// Get all therapists
router.get("/", therapistController.getAllTherapists);

// Get single therapist profile
router.get("/:id", therapistController.getTherapistProfile);

module.exports = router;