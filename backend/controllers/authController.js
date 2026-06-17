const asyncHandler = require("express-async-handler");
const { validationResult } = require("express-validator");
const Admin = require("../models/Admin");
const { generateToken, setTokenCookie, clearTokenCookie } = require("../utils/generateToken");

const MAX_LOGIN_ATTEMPTS = 5;
const LOCK_TIME = 15 * 60 * 1000; // 15 minutes

/**
 * @desc    Log in admin and set httpOnly JWT cookie
 * @route   POST /api/auth/login
 * @access  Public
 */
const loginAdmin = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400);
    throw new Error(errors.array()[0].msg);
  }

  const { email, password } = req.body;

  const admin = await Admin.findOne({ email: email.toLowerCase() }).select("+password");

  if (!admin) {
    res.status(401);
    throw new Error("Invalid email or password");
  }

  if (admin.isLocked) {
    res.status(423);
    throw new Error("Account temporarily locked due to too many failed login attempts. Try again later.");
  }

  const isMatch = await admin.matchPassword(password);

  if (!isMatch) {
    admin.loginAttempts += 1;
    if (admin.loginAttempts >= MAX_LOGIN_ATTEMPTS) {
      admin.lockUntil = Date.now() + LOCK_TIME;
    }
    await admin.save();

    res.status(401);
    throw new Error("Invalid email or password");
  }

  // Successful login - reset attempt counter
  admin.loginAttempts = 0;
  admin.lockUntil = undefined;
  admin.lastLogin = new Date();
  await admin.save();

  const token = generateToken(admin._id);
  setTokenCookie(res, token);

  res.status(200).json({
    success: true,
    message: "Logged in successfully",
    admin: {
      id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
      lastLogin: admin.lastLogin,
    },
    // Also return the raw token so non-browser clients (Postman, mobile) can use Bearer auth
    token,
  });
});

/**
 * @desc    Log out admin (clears cookie)
 * @route   POST /api/auth/logout
 * @access  Private
 */
const logoutAdmin = asyncHandler(async (req, res) => {
  clearTokenCookie(res);
  res.status(200).json({ success: true, message: "Logged out successfully" });
});

/**
 * @desc    Get currently authenticated admin
 * @route   GET /api/auth/me
 * @access  Private
 */
const getMe = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    admin: {
      id: req.admin._id,
      name: req.admin.name,
      email: req.admin.email,
      role: req.admin.role,
      lastLogin: req.admin.lastLogin,
    },
  });
});

/**
 * @desc    Change the logged-in admin's password
 * @route   PUT /api/auth/change-password
 * @access  Private
 */
const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword) {
    res.status(400);
    throw new Error("Current and new password are required");
  }

  if (newPassword.length < 8) {
    res.status(400);
    throw new Error("New password must be at least 8 characters long");
  }

  const admin = await Admin.findById(req.admin._id).select("+password");
  const isMatch = await admin.matchPassword(currentPassword);

  if (!isMatch) {
    res.status(401);
    throw new Error("Current password is incorrect");
  }

  admin.password = newPassword;
  await admin.save();

  res.status(200).json({ success: true, message: "Password updated successfully" });
});

module.exports = { loginAdmin, logoutAdmin, getMe, changePassword };
