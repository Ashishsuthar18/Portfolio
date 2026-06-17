const express = require("express");
const {
  getProjects,
  getProject,
  createProject,
  updateProject,
  deleteProject,
} = require("../controllers/projectController");
const { protect } = require("../middleware/authMiddleware");
const { uploadImage } = require("../middleware/upload");

const router = express.Router();

router.get("/", getProjects);
router.get("/:id", getProject);
router.post("/", protect, uploadImage.single("image"), createProject);
router.put("/:id", protect, uploadImage.single("image"), updateProject);
router.delete("/:id", protect, deleteProject);

module.exports = router;
