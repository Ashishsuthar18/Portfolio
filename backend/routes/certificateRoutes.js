const express = require("express");
const {
  getCertificates,
  getCertificate,
  createCertificate,
  updateCertificate,
  deleteCertificate,
} = require("../controllers/certificateController");
const { protect } = require("../middleware/authMiddleware");
const multer = require("multer");

const router = express.Router();

// Certificates accept two possible files: a preview image and an optional full PDF
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
});
const certificateUploadFields = upload.fields([
  { name: "image", maxCount: 1 },
  { name: "certificateFile", maxCount: 1 },
]);

router.get("/", getCertificates);
router.get("/:id", getCertificate);
router.post("/", protect, certificateUploadFields, createCertificate);
router.put("/:id", protect, certificateUploadFields, updateCertificate);
router.delete("/:id", protect, deleteCertificate);

module.exports = router;
