const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema(
  {
    fileUrl: { type: String, default: "" },
    publicId: { type: String, default: "" },
    originalName: { type: String, default: "" },
    fileSize: { type: Number, default: 0 }, // bytes
  },
  { timestamps: true }
);

module.exports = mongoose.model("Resume", resumeSchema);
