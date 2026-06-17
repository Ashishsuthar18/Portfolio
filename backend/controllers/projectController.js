const asyncHandler = require("express-async-handler");
const Project = require("../models/Project");
const { uploadBufferToCloudinary, destroyCloudinaryAsset } = require("../config/cloudinary");

/**
 * @desc    Get all projects, optionally filtered by category and/or search query
 * @route   GET /api/projects?category=Web%20App&search=chat
 * @access  Public
 */
const getProjects = asyncHandler(async (req, res) => {
  const { category, search } = req.query;
  const filter = {};

  if (category && category !== "All") {
    filter.category = category;
  }

  if (search) {
    filter.$or = [
      { title: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } },
      { techStack: { $regex: search, $options: "i" } },
    ];
  }

  const projects = await Project.find(filter).sort({ order: 1, createdAt: -1 });
  res.status(200).json({ success: true, count: projects.length, data: projects });
});

/**
 * @desc    Get single project
 * @route   GET /api/projects/:id
 * @access  Public
 */
const getProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) {
    res.status(404);
    throw new Error("Project not found");
  }
  res.status(200).json({ success: true, data: project });
});

/**
 * @desc    Create a project (multipart/form-data with optional "image" file)
 * @route   POST /api/projects
 * @access  Private
 */
const createProject = asyncHandler(async (req, res) => {
  const projectData = {
    ...req.body,
    techStack:
      typeof req.body.techStack === "string" ? JSON.parse(req.body.techStack) : req.body.techStack,
  };

  if (req.file) {
    const result = await uploadBufferToCloudinary(req.file.buffer, {
      folder: "honey-portfolio/projects",
    });
    projectData.image = { url: result.secure_url, publicId: result.public_id };
  }

  const project = await Project.create(projectData);
  res.status(201).json({ success: true, message: "Project added", data: project });
});

/**
 * @desc    Update a project
 * @route   PUT /api/projects/:id
 * @access  Private
 */
const updateProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) {
    res.status(404);
    throw new Error("Project not found");
  }

  const fields = ["title", "description", "category", "githubUrl", "liveUrl", "featured", "order"];
  fields.forEach((field) => {
    if (req.body[field] !== undefined) project[field] = req.body[field];
  });

  if (req.body.techStack !== undefined) {
    project.techStack =
      typeof req.body.techStack === "string" ? JSON.parse(req.body.techStack) : req.body.techStack;
  }

  if (req.file) {
    if (project.image?.publicId) await destroyCloudinaryAsset(project.image.publicId);
    const result = await uploadBufferToCloudinary(req.file.buffer, {
      folder: "honey-portfolio/projects",
    });
    project.image = { url: result.secure_url, publicId: result.public_id };
  }

  await project.save();
  res.status(200).json({ success: true, message: "Project updated", data: project });
});

/**
 * @desc    Delete a project
 * @route   DELETE /api/projects/:id
 * @access  Private
 */
const deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) {
    res.status(404);
    throw new Error("Project not found");
  }

  if (project.image?.publicId) await destroyCloudinaryAsset(project.image.publicId);

  await project.deleteOne();
  res.status(200).json({ success: true, message: "Project deleted" });
});

module.exports = { getProjects, getProject, createProject, updateProject, deleteProject };
