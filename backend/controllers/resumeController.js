const asyncHandler = require("express-async-handler");
const Resume = require("../models/Resume");
const { uploadBufferToCloudinary, destroyCloudinaryAsset } = require("../config/cloudinary");

/**
 * @desc    Get current resume metadata
 * @route   GET /api/resume
 * @access  Public
 */
const getResume = asyncHandler(async (req, res) => {
  const resume = await Resume.findOne().sort({ createdAt: -1 });
  res.status(200).json({ success: true, data: resume || null });
});

/**
 * @desc    Upload / replace the resume PDF
 * @route   POST /api/resume
 * @access  Private
 */
const uploadResume = asyncHandler(async (req, res) => {
  if (!req.file) {
    res.status(400);
    throw new Error("A PDF file is required");
  }

  const existing = await Resume.findOne();
  if (existing?.publicId) {
    await destroyCloudinaryAsset(existing.publicId, "raw");
  }

  const result = await uploadBufferToCloudinary(req.file.buffer, {
    folder: "honey-portfolio/resume",
    resource_type: "raw",
    format: "pdf",
  });

  const resumeData = {
    fileUrl: result.secure_url,
    publicId: result.public_id,
    originalName: req.file.originalname,
    fileSize: req.file.size,
  };

  let resume;
  if (existing) {
    Object.assign(existing, resumeData);
    resume = await existing.save();
  } else {
    resume = await Resume.create(resumeData);
  }

  res.status(200).json({ success: true, message: "Resume uploaded successfully", data: resume });
});

/**
 * @desc    Delete the current resume
 * @route   DELETE /api/resume
 * @access  Private
 */
const deleteResume = asyncHandler(async (req, res) => {
  const resume = await Resume.findOne();
  if (!resume) {
    res.status(404);
    throw new Error("No resume found");
  }

  if (resume.publicId) await destroyCloudinaryAsset(resume.publicId, "raw");
  await resume.deleteOne();

  res.status(200).json({ success: true, message: "Resume removed" });
});

module.exports = { getResume, uploadResume, deleteResume };
