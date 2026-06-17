const express = require("express");
const { body } = require("express-validator");
const {
  getContactInfo,
  updateContactInfo,
  submitMessage,
  getMessages,
  updateMessageStatus,
  deleteMessage,
  getDashboardStats,
} = require("../controllers/contactController");
const { protect } = require("../middleware/authMiddleware");
const { contactLimiter } = require("../middleware/rateLimiters");

const router = express.Router();

// Public
router.get("/info", getContactInfo);

router.post(
  "/message",
  contactLimiter,
  [
    body("name").trim().notEmpty().withMessage("Name is required").isLength({ max: 100 }),
    body("email").isEmail().withMessage("A valid email is required"),
    body("message")
      .trim()
      .notEmpty()
      .withMessage("Message cannot be empty")
      .isLength({ max: 3000 })
      .withMessage("Message is too long"),
  ],
  submitMessage
);

// Private (admin)
router.put("/info", protect, updateContactInfo);
router.get("/messages", protect, getMessages);
router.patch("/messages/:id", protect, updateMessageStatus);
router.delete("/messages/:id", protect, deleteMessage);
router.get("/dashboard-stats", protect, getDashboardStats);

module.exports = router;
