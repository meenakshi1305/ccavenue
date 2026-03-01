const express = require("express");
const router = express.Router();

const {
  initiatePayment,
  paymentResponse,
} = require("../Controllers/paymentController");

router.post("/pay", initiatePayment);
router.post("/payment-response", paymentResponse);
router.get("/payment-response", paymentResponse);

module.exports = router;
