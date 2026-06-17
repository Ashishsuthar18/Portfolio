/**
 * Seeds the database with an admin account and Ashish's real portfolio content.
 *
 * Usage:
 *   npm run seed            -> seed/upsert content
 *   npm run seed:destroy    -> wipe all collections this script manages
 *
 * Note on certificates: the two certificates below use placeholder preview
 * images (via placehold.co) since this script can't upload real files.
 * Once seeded, open Admin → Certificates → Edit on each one and upload the
 * actual certificate screenshot/PDF to replace the placeholder.
 */
require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");

const Admin = require("../models/Admin");
const About = require("../models/About");
const Qualification = require("../models/Qualification");
const Skill = require("../models/Skill");
const Project = require("../models/Project");
const Certificate = require("../models/Certificate");
const ContactInfo = require("../models/ContactInfo");

const qualifications = [
  {
    degree: "B.Tech in Computer Engineering",
    institution: "Indus University, Ahmedabad",
    startYear: 2024,
    endYear: 2028,
    scoreType: "CGPA",
    score: 9.48,
    maxScore: 10,
    achievements: [],
    description: "Currently in Semester 5. CGPA reflects the average across Semesters 1–3.",
    order: 0,
  },
  {
    degree: "Senior Secondary (Class XII)",
    institution: "Swami Vivekanand Govt. Model School, Jhadoli, Block Pindwara, District Sirohi",
    startYear: 2022,
    endYear: 2024,
    scoreType: "Percentage",
    score: 70.2,
    maxScore: 100,
    achievements: [],
    description: "",
    order: 1,
  },
  {
    degree: "Secondary (Class X)",
    institution: "PM Shree Govt. Sr. Sec. School, Veerwara, District Sirohi, Rajasthan",
    startYear: 2020,
    endYear: 2022,
    scoreType: "Percentage",
    score: 87.83,
    maxScore: 100,
    achievements: [],
    description: "",
    order: 2,
  },
];

const skills = [
  { name: "Java", category: "Programming Languages", proficiency: 65, order: 0 },
  { name: "C++", category: "Programming Languages", proficiency: 65, order: 1 },
  { name: "Python", category: "Programming Languages", proficiency: 65, order: 2 },
  { name: "C", category: "Programming Languages", proficiency: 35, order: 3 },

  { name: "HTML", category: "Web Development", proficiency: 65, order: 0 },
  { name: "CSS", category: "Web Development", proficiency: 65, order: 1 },

  { name: "Git", category: "Tools & Technologies", proficiency: 60, order: 0 },
  { name: "VS Code", category: "Tools & Technologies", proficiency: 70, order: 1 },
  { name: "MySQL", category: "Tools & Technologies", proficiency: 35, order: 2 },
];

// No projects yet - Ashish can add these through the dashboard as he builds them.
const projects = [];

const certificates = [
  {
    title: "Data Science",
    organization: "Internshala",
    completionDate: new Date("2025-11-01"),
    description: "A training program covering data science fundamentals, including data analysis and visualization.",
    skillsCovered: ["Python", "Data Analysis", "Statistics"],
    image: {
      url: "https://placehold.co/600x400/2F4BFF/FFFFFF?text=Data+Science+%E2%80%94+Internshala",
      publicId: "placeholder-data-science-internshala",
    },
    credentialUrl: "",
    order: 0,
  },
  {
    title: "Generative AI and Prompt Engineering",
    organization: "Indus University",
    completionDate: new Date("2026-06-30"),
    description: "A course on generative AI fundamentals and effective prompt engineering techniques.",
    skillsCovered: ["Generative AI", "Prompt Engineering"],
    image: {
      url: "https://placehold.co/600x400/2F4BFF/FFFFFF?text=Generative+AI+%26+Prompt+Engineering",
      publicId: "placeholder-genai-prompt-engineering",
    },
    credentialUrl: "",
    order: 1,
  },
];

const seedData = async () => {
  try {
    await connectDB();

    // --- Admin account ---
    const adminEmail = (process.env.ADMIN_EMAIL || "ashishsuthar051105@gmail.com").toLowerCase();
    const existingAdmin = await Admin.findOne({ email: adminEmail });
    if (!existingAdmin) {
      await Admin.create({
        name: process.env.ADMIN_NAME || "Ashish Suthar",
        email: adminEmail,
        password: process.env.ADMIN_PASSWORD || "ChangeThisPassword123!",
        role: "superadmin",
      });
      console.log(`Admin account created: ${adminEmail}`);
    } else {
      console.log(`Admin account already exists: ${adminEmail}`);
    }

    // --- About (singleton) ---
    const aboutCount = await About.countDocuments();
    if (aboutCount === 0) {
      await About.create({});
      console.log("About content created (using model defaults)");
    }

    // --- Contact info (singleton) ---
    const contactCount = await ContactInfo.countDocuments();
    if (contactCount === 0) {
      await ContactInfo.create({});
      console.log("Contact info created (using model defaults)");
    }

    // --- Qualifications ---
    const qualCount = await Qualification.countDocuments();
    if (qualCount === 0) {
      await Qualification.insertMany(qualifications);
      console.log(`Seeded ${qualifications.length} qualifications`);
    }

    // --- Skills ---
    const skillCount = await Skill.countDocuments();
    if (skillCount === 0) {
      await Skill.insertMany(skills);
      console.log(`Seeded ${skills.length} skills`);
    }

    // --- Certificates ---
    const certCount = await Certificate.countDocuments();
    if (certCount === 0 && certificates.length > 0) {
      await Certificate.insertMany(certificates);
      console.log(
        `Seeded ${certificates.length} certificates (with placeholder images - replace via Admin > Certificates > Edit)`
      );
    }

    // --- Projects ---
    const projectCount = await Project.countDocuments();
    if (projectCount === 0 && projects.length > 0) {
      await Project.insertMany(projects);
      console.log(`Seeded ${projects.length} projects`);
    } else if (projects.length === 0) {
      console.log("No projects seeded yet - add your first one via Admin > Projects.");
    }

    console.log("Seeding complete.");
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await connectDB();
    await Promise.all([
      Qualification.deleteMany(),
      Skill.deleteMany(),
      Project.deleteMany(),
      Certificate.deleteMany(),
    ]);
    console.log("Sample content destroyed (admin account and About/ContactInfo preserved).");
    process.exit(0);
  } catch (error) {
    console.error("Destroy failed:", error);
    process.exit(1);
  }
};

if (process.argv.includes("--destroy")) {
  destroyData();
} else {
  seedData();
}
