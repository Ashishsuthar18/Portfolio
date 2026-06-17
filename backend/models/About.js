const mongoose = require("mongoose");

const aboutSchema = new mongoose.Schema(
  {
    name: { type: String, default: "Ashish Suthar" },
    title: { type: String, default: "B.Tech Computer Engineering Student" },
    tagline: {
      type: String,
      default: "I'm working toward becoming a Data Analyst / Data Scientist, with a growing interest in machine learning.",
    },
    bio: {
      type: String,
      default:
        "I'm Ashish Suthar, pursuing a B.Tech in Computer Engineering at Indus University, Ahmedabad. I'm aiming to become a Data Analyst / Data Scientist, and I enjoy exploring machine learning alongside my coursework.",
    },
    careerObjective: {
      type: String,
      default:
        "To grow into a Data Analyst / Data Scientist role where I can apply my programming and analytical skills to extract meaningful insights from real-world data.",
    },
    interests: {
      type: [String],
      default: [],
    },
    hobbies: {
      type: [String],
      default: ["Playing Cricket", "Listening to Music", "Watching Movies"],
    },
    technicalInterests: {
      type: [String],
      default: ["Data Analysis", "Data Science", "Machine Learning"],
    },
    profileImage: {
      url: { type: String, default: "" },
      publicId: { type: String, default: "" },
    },
    location: { type: String, default: "Ahmedabad, India" },
    yearsOfExperience: { type: Number, default: 1 },
  },
  { timestamps: true }
);

// This collection is intended to hold exactly one document.
module.exports = mongoose.model("About", aboutSchema);
