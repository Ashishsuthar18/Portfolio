const asyncHandler = require("express-async-handler");
const Qualification = require("../models/Qualification");

/**
 * @desc    Get all qualifications, ordered for the education timeline
 * @route   GET /api/qualifications
 * @access  Public
 */
const getQualifications = asyncHandler(async (req, res) => {
  const qualifications = await Qualification.find().sort({ order: 1, startYear: -1 });
  res.status(200).json({ success: true, count: qualifications.length, data: qualifications });
});

/**
 * @desc    Get single qualification
 * @route   GET /api/qualifications/:id
 * @access  Public
 */
const getQualification = asyncHandler(async (req, res) => {
  const qualification = await Qualification.findById(req.params.id);
  if (!qualification) {
    res.status(404);
    throw new Error("Qualification not found");
  }
  res.status(200).json({ success: true, data: qualification });
});

/**
 * @desc    Create a qualification
 * @route   POST /api/qualifications
 * @access  Private
 */
const createQualification = asyncHandler(async (req, res) => {
  const qualification = await Qualification.create(req.body);
  res.status(201).json({ success: true, message: "Qualification added", data: qualification });
});

/**
 * @desc    Update a qualification
 * @route   PUT /api/qualifications/:id
 * @access  Private
 */
const updateQualification = asyncHandler(async (req, res) => {
  const qualification = await Qualification.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!qualification) {
    res.status(404);
    throw new Error("Qualification not found");
  }
  res.status(200).json({ success: true, message: "Qualification updated", data: qualification });
});

/**
 * @desc    Delete a qualification
 * @route   DELETE /api/qualifications/:id
 * @access  Private
 */
const deleteQualification = asyncHandler(async (req, res) => {
  const qualification = await Qualification.findByIdAndDelete(req.params.id);
  if (!qualification) {
    res.status(404);
    throw new Error("Qualification not found");
  }
  res.status(200).json({ success: true, message: "Qualification deleted" });
});

module.exports = {
  getQualifications,
  getQualification,
  createQualification,
  updateQualification,
  deleteQualification,
};
