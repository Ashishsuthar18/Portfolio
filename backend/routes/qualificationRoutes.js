const express = require("express");
const {
  getQualifications,
  getQualification,
  createQualification,
  updateQualification,
  deleteQualification,
} = require("../controllers/qualificationController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getQualifications);
router.get("/:id", getQualification);
router.post("/", protect, createQualification);
router.put("/:id", protect, updateQualification);
router.delete("/:id", protect, deleteQualification);

module.exports = router;
