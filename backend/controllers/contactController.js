const asyncHandler = require("express-async-handler");
const { validationResult } = require("express-validator");
const ContactInfo = require("../models/ContactInfo");
const Message = require("../models/Message");
const Project = require("../models/Project");
const Certificate = require("../models/Certificate");
const Qualification = require("../models/Qualification");
const Skill = require("../models/Skill");
const { sendContactNotification } = require("../utils/mailer");

/**
 * @desc    Get public contact info (email, socials, etc.)
 * @route   GET /api/contact/info
 * @access  Public
 */
const getContactInfo = asyncHandler(async (req, res) => {
  let info = await ContactInfo.findOne();
  if (!info) info = await ContactInfo.create({});
  res.status(200).json({ success: true, data: info });
});

/**
 * @desc    Update contact info
 * @route   PUT /api/contact/info
 * @access  Private
 */
const updateContactInfo = asyncHandler(async (req, res) => {
  let info = await ContactInfo.findOne();
  if (!info) {
    info = await ContactInfo.create(req.body);
  } else {
    Object.assign(info, req.body);
    await info.save();
  }
  res.status(200).json({ success: true, message: "Contact info updated", data: info });
});

/**
 * @desc    Submit the public contact form
 * @route   POST /api/contact/message
 * @access  Public
 */
const submitMessage = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400);
    throw new Error(errors.array()[0].msg);
  }

  const { name, email, subject, message } = req.body;

  const newMessage = await Message.create({
    name,
    email,
    subject: subject || undefined,
    message,
    ipAddress: req.ip,
  });

  // Fire-and-forget; never blocks or fails the response to the visitor
  sendContactNotification(newMessage);

  res.status(201).json({
    success: true,
    message: "Thanks for reaching out! Your message has been received.",
  });
});

/**
 * @desc    Get all contact form submissions (newest first)
 * @route   GET /api/contact/messages
 * @access  Private
 */
const getMessages = asyncHandler(async (req, res) => {
  const messages = await Message.find().sort({ createdAt: -1 });
  const unreadCount = await Message.countDocuments({ read: false });
  res.status(200).json({ success: true, count: messages.length, unreadCount, data: messages });
});

/**
 * @desc    Mark a message read/unread
 * @route   PATCH /api/contact/messages/:id
 * @access  Private
 */
const updateMessageStatus = asyncHandler(async (req, res) => {
  const message = await Message.findByIdAndUpdate(
    req.params.id,
    { read: req.body.read !== undefined ? req.body.read : true },
    { new: true }
  );
  if (!message) {
    res.status(404);
    throw new Error("Message not found");
  }
  res.status(200).json({ success: true, data: message });
});

/**
 * @desc    Delete a message
 * @route   DELETE /api/contact/messages/:id
 * @access  Private
 */
const deleteMessage = asyncHandler(async (req, res) => {
  const message = await Message.findByIdAndDelete(req.params.id);
  if (!message) {
    res.status(404);
    throw new Error("Message not found");
  }
  res.status(200).json({ success: true, message: "Message deleted" });
});

/**
 * @desc    Aggregate counts for the admin dashboard overview
 * @route   GET /api/contact/dashboard-stats
 * @access  Private
 */
const getDashboardStats = asyncHandler(async (req, res) => {
  const [projects, certificates, qualifications, skills, totalMessages, unreadMessages] =
    await Promise.all([
      Project.countDocuments(),
      Certificate.countDocuments(),
      Qualification.countDocuments(),
      Skill.countDocuments(),
      Message.countDocuments(),
      Message.countDocuments({ read: false }),
    ]);

  const recentMessages = await Message.find().sort({ createdAt: -1 }).limit(5);

  res.status(200).json({
    success: true,
    data: {
      projects,
      certificates,
      qualifications,
      skills,
      totalMessages,
      unreadMessages,
      recentMessages,
    },
  });
});

module.exports = {
  getContactInfo,
  updateContactInfo,
  submitMessage,
  getMessages,
  updateMessageStatus,
  deleteMessage,
  getDashboardStats,
};
