const express = require("express");

const router = express.Router();

const authMiddleware = require("../TherapistMiddleware/authMiddleware");
const { getPatients } = require("../TherapistController/patientController");

router.get("/", authMiddleware, getPatients);

module.exports = router;
