const express = require("express");

const router = express.Router();
console.log("hitting route");
const {
  registerTherapist,
  loginTherapist,
} = require("../controllers/therapistAuthController");

router.post(
  "/register",
  registerTherapist
);

router.post(
  "/login",
  loginTherapist
);

module.exports = router;