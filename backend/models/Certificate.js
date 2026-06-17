const mongoose = require("mongoose");

const certificateSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Course / certificate title is required"],
      trim: true,
    },
    organization: {
      type: String,
      required: [true, "Issuing organization is required"],
      trim: true,
    },
    completionDate: {
      type: Date,
      required: [true, "Completion date is required"],
    },
    description: {
      type: String,
      default: "",
    },
    skillsCovered: {
      type: [String],
      default: [],
    },
    image: {
      url: { type: String, required: true }, // certificate preview image
      publicId: { type: String, required: true },
    },
    certificateFile: {
      url: { type: String, default: "" }, // optional full PDF / high-res certificate
      publicId: { type: String, default: "" },
    },
    credentialUrl: {
      type: String, // external verification link, e.g. Coursera/Udemy credential URL
      default: "",
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Certificate", certificateSchema);
