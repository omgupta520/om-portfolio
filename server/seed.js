import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Project from "./models/Project.js";

dotenv.config();
await connectDB();

const projects = [
  {
    title: "Job Portal",
    description: "A full-stack hiring platform with job listings, applicant workflows, employer features, and clean role-based architecture.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/omgupta520",
    live: "",
    featured: true,
    order: 1
  },
  {
    title: "EMS",
    description: "An Employee Management System for managing employee records, admin workflows, and structured operational data.",
    tech: ["React", "Express", "MongoDB", "JavaScript"],
    github: "https://github.com/omgupta520",
    live: "",
    featured: true,
    order: 2
  },
  {
    title: "GenAI Experiments",
    description: "AI-focused prototypes using LLMs, prompt engineering, Python, and automation concepts.",
    tech: ["Python", "LLMs", "AI/ML", "APIs"],
    github: "https://github.com/omgupta520",
    live: "",
    featured: false,
    order: 3
  }
];

await Project.deleteMany();
await Project.insertMany(projects);

console.log("Projects seeded successfully");
process.exit(0);
