const express = require("express");
const { body } = require("express-validator");
const { loginAdmin, logoutAdmin, getMe, changePassword } = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");
const { loginLimiter } = require("../middleware/rateLimiters");

const router = express.Router();

router.post(
  "/login",
  loginLimiter,
  [
    body("email").isEmail().withMessage("A valid email is required"),
    body("password").notEmpty().withMessage("Password is required"),
  ],
  loginAdmin
);

router.post("/logout", protect, logoutAdmin);
router.get("/me", protect, getMe);
router.put("/change-password", protect, changePassword);

module.exports = router;
