const mongoose = require("mongoose");

const contactInfoSchema = new mongoose.Schema(
  {
    email: { type: String, default: "ashishsuthar051105@gmail.com" },
    phone: { type: String, default: "" },
    location: { type: String, default: "Ahmedabad, India" },
    linkedin: { type: String, default: "https://www.linkedin.com/in/ashish-suthar-6099b6300" },
    github: { type: String, default: "https://github.com/Ashishsuthar18" },
    twitter: { type: String, default: "" },
    instagram: { type: String, default: "https://instagram.com/ashish_sthr" },
    leetcode: { type: String, default: "" },
    website: { type: String, default: "" },
    availableForWork: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("ContactInfo", contactInfoSchema);
