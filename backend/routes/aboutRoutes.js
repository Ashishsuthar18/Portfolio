const express = require("express");
const { getAbout, updateAbout } = require("../controllers/aboutController");
const { protect } = require("../middleware/authMiddleware");
const { uploadImage } = require("../middleware/upload");

const router = express.Router();

router.get("/", getAbout);
router.put("/", protect, uploadImage.single("profileImage"), updateAbout);

module.exports = router;
