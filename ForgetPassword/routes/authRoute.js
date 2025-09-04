const express = require("express");
const path = require("path");
const {
  Register,
  Login,
  ForgotPassword,
  ResetPassword,
  VerifyEmail,
} = require("../controllers/authController");
const router = express.Router();

// middleware

router.post("/register", Register);
// verify Email
router.get("/verify-email/:token", VerifyEmail);
router.post("/login", Login);

// Forgot Password
router.post("/forget-password", ForgotPassword);

// Reset Password get

router.get("/reset-password/:token", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/reset-password.html"));
});

// Reset Password post
router.post("/reset-password/:token", ResetPassword);


module.exports = router;
