const express = require("express");
const {
  sendPhoneOtp,
  verifyPhoneOtp,
  sendEmailOtp,
  verifyEmailOtp,
  setPassword,
  loginWithPassword,
  completePhoneSignup
} = require("../controllers/authController");

const router = express.Router();

router.post("/send-phone-otp", sendPhoneOtp);
router.post("/verify-phone-otp", verifyPhoneOtp);
router.post("/complete-phone-signup", completePhoneSignup);

router.post("/send-email-otp", sendEmailOtp);
router.post("/verify-email-otp", verifyEmailOtp);

router.post("/set-password", setPassword);
router.post("/login-password", loginWithPassword);

module.exports = router;
