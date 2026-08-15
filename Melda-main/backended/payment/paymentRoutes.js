const express = require("express");

const router = express.Router();

const {
  createPayment,
  getPayment,
} = require("./paymentController");

/**
 * CREATE PAYMENT INTENT
 */
router.post("/create", createPayment);

/**
 * GET PAYMENT STATUS
 */
router.get("/:id", getPayment);

module.exports = router;