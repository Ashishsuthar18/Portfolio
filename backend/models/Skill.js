const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Skill name is required"],
      trim: true,
    },
    category: {
      type: String,
      enum: ["Programming Languages", "Web Development", "Tools & Technologies", "Other"],
      required: [true, "Category is required"],
    },
    proficiency: {
      type: Number, // 0 - 100, drives the progress bar width
      min: 0,
      max: 100,
      required: [true, "Proficiency percentage is required"],
    },
    icon: {
      type: String, // optional icon identifier, e.g. react-icons key like "FaReact"
      default: "",
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

skillSchema.index({ category: 1, order: 1 });

module.exports = mongoose.model("Skill", skillSchema);
