import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Project title is required"],
      trim: true,
      maxlength: 120
    },
    description: {
      type: String,
      required: [true, "Project description is required"],
      trim: true,
      maxlength: 600
    },
    tech: {
      type: [String],
      default: []
    },
    github: {
      type: String,
      default: ""
    },
    live: {
      type: String,
      default: ""
    },
    featured: {
      type: Boolean,
      default: false
    },
    order: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

export default mongoose.model("Project", projectSchema);
