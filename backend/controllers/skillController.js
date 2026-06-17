const asyncHandler = require("express-async-handler");
const Skill = require("../models/Skill");

/**
 * @desc    Get all skills, grouped by category
 * @route   GET /api/skills
 * @access  Public
 */
const getSkills = asyncHandler(async (req, res) => {
  const skills = await Skill.find().sort({ category: 1, order: 1, name: 1 });

  const grouped = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {});

  res.status(200).json({ success: true, count: skills.length, data: skills, grouped });
});

/**
 * @desc    Create a skill
 * @route   POST /api/skills
 * @access  Private
 */
const createSkill = asyncHandler(async (req, res) => {
  const skill = await Skill.create(req.body);
  res.status(201).json({ success: true, message: "Skill added", data: skill });
});

/**
 * @desc    Update a skill
 * @route   PUT /api/skills/:id
 * @access  Private
 */
const updateSkill = asyncHandler(async (req, res) => {
  const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!skill) {
    res.status(404);
    throw new Error("Skill not found");
  }
  res.status(200).json({ success: true, message: "Skill updated", data: skill });
});

/**
 * @desc    Delete a skill
 * @route   DELETE /api/skills/:id
 * @access  Private
 */
const deleteSkill = asyncHandler(async (req, res) => {
  const skill = await Skill.findByIdAndDelete(req.params.id);
  if (!skill) {
    res.status(404);
    throw new Error("Skill not found");
  }
  res.status(200).json({ success: true, message: "Skill deleted" });
});

module.exports = { getSkills, createSkill, updateSkill, deleteSkill };
