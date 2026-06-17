const mongoose = require("mongoose");

const qualificationSchema = new mongoose.Schema(
  {
    degree: {
      type: String,
      required: [true, "Degree / exam name is required"],
      trim: true,
    },
    institution: {
      type: String,
      required: [true, "Institution name is required"],
      trim: true,
    },
    startYear: {
      type: Number,
      required: [true, "Start year is required"],
    },
    endYear: {
      type: Number, // can be left null for "present"
    },
    scoreType: {
      type: String,
      enum: ["CGPA", "Percentage"],
      default: "CGPA",
    },
    score: {
      type: Number, // e.g. 8.7 for CGPA or 87 for percentage
      required: [true, "Score is required"],
    },
    maxScore: {
      type: Number,
      default: 10, // 10 for CGPA scale, 100 for percentage
    },
    achievements: {
      type: [String],
      default: [],
    },
    description: {
      type: String,
      default: "",
    },
    order: {
      type: Number,
      default: 0, // lower order = appears first (most recent)
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Qualification", qualificationSchema);
