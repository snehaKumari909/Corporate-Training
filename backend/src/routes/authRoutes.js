const express = require("express");
const router = express.Router();
const passport = require("passport");
const jwt = require("jsonwebtoken");
const authController = require("../controllers/authController");

// --------------------
// Local Auth Routes
// --------------------
// router.post("/signup", authController.register); // renamed from signup to match controller
router.post("/send-otp", authController.sendOtp); // Step 1: Send OTP
router.post("/verify-otp", authController.verifyOtpAndRegister); // Step 2: Verify and create account
router.post("/login", authController.login);
router.post("/forgot-password", authController.forgotPassword);
router.post("/reset-password", authController.resetPassword);



// --------------------
// Google OAuth Routes
// --------------------
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

router.get(
  "/google/callback",
  passport.authenticate("google", { session: false, failureRedirect: "/login" }),
  (req, res) => {
    const token = jwt.sign(
      { id: req.user._id, role: req.user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // Redirect user to correct dashboard
    res.redirect(
      `${process.env.FRONTEND_URL}/trainee/dashboard?token=${token}&role=${req.user.role}`
    );
  }
);

// --------------------
// LinkedIn OAuth Routes
// --------------------
router.get(
  "/linkedin",
  passport.authenticate("linkedin", { scope: ["r_liteprofile", "r_emailaddress"] })
);

router.get(
  "/linkedin/callback",
  passport.authenticate("linkedin", { session: false, failureRedirect: "/login" }),
  (req, res) => {
    const token = jwt.sign(
      { id: req.user._id, role: req.user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

   res.redirect(
  `${process.env.FRONTEND_URL}/${req.user.role}/dashboard?token=${token}&role=${req.user.role}`
);
  }
);

module.exports = router;
