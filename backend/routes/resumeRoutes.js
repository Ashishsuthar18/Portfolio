const express = require("express");
const { getResume, uploadResume, deleteResume } = require("../controllers/resumeController");
const { protect } = require("../middleware/authMiddleware");
const { uploadDocument } = require("../middleware/upload");

const router = express.Router();

router.get("/", getResume);
router.post("/", protect, uploadDocument.single("resume"), uploadResume);
router.delete("/", protect, deleteResume);

module.exports = router;
