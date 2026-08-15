const express = require("express");
const router = express.Router();

const authController = require("../TherapistController/authController");

router.post("/login", authController.loginTherapist);

module.exports = router;
