const asyncHandler = require("express-async-handler");
const About = require("../models/About");
const { uploadBufferToCloudinary, destroyCloudinaryAsset } = require("../config/cloudinary");

/**
 * @desc    Get About Me content (creates a default doc the first time)
 * @route   GET /api/about
 * @access  Public
 */
const getAbout = asyncHandler(async (req, res) => {
  let about = await About.findOne();
  if (!about) {
    about = await About.create({});
  }
  res.status(200).json({ success: true, data: about });
});

/**
 * @desc    Update About Me content
 * @route   PUT /api/about
 * @access  Private
 */
const updateAbout = asyncHandler(async (req, res) => {
  let about = await About.findOne();
  if (!about) {
    about = new About({});
  }

  const fields = [
    "name",
    "title",
    "tagline",
    "bio",
    "careerObjective",
    "location",
    "yearsOfExperience",
  ];
  fields.forEach((field) => {
    if (req.body[field] !== undefined) about[field] = req.body[field];
  });

  // Array fields may arrive as JSON strings (multipart/form-data) or real arrays (JSON requests)
  ["interests", "hobbies", "technicalInterests"].forEach((field) => {
    if (req.body[field] !== undefined) {
      about[field] =
        typeof req.body[field] === "string" ? JSON.parse(req.body[field]) : req.body[field];
    }
  });

  // Optional new profile image upload
  if (req.file) {
    if (about.profileImage?.publicId) {
      await destroyCloudinaryAsset(about.profileImage.publicId);
    }
    const result = await uploadBufferToCloudinary(req.file.buffer, {
      folder: "honey-portfolio/profile",
    });
    about.profileImage = { url: result.secure_url, publicId: result.public_id };
  }

  await about.save();
  res.status(200).json({ success: true, message: "About section updated", data: about });
});

module.exports = { getAbout, updateAbout };
