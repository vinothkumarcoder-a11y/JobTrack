
import mongoose, { Document, Schema, Types } from "mongoose";

export type ApplicationStatus =
  | "Saved"
  | "Applied"
  | "Interview"
  | "Offer"
  | "Rejected"
  | "Withdrawn";

export type EmploymentType =
  | "Full-time"
  | "Part-time"
  | "Contract"
  | "Internship"
  | "Freelance";

export type WorkMode =
  | "Remote"
  | "On-site"
  | "Hybrid";

export interface IJobApplication extends Document {
  user: Types.ObjectId;
  companyName: string;
  jobTitle: string;
  location?: string;
  employmentType?: EmploymentType;
  workMode?: WorkMode;
  jobUrl?: string;
  salary?: string;
  appliedDate: Date;
  status: ApplicationStatus;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const jobApplicationSchema = new Schema<IJobApplication>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    companyName: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
    },

    jobTitle: {
      type: String,
      required: [true, "Job title is required"],
      trim: true,
    },

    location: {
      type: String,
      trim: true,
    },

    employmentType: {
      type: String,
      enum: [
        "Full-time",
        "Part-time",
        "Contract",
        "Internship",
        "Freelance",
      ],
    },

    workMode: {
      type: String,
      enum: ["Remote", "On-site", "Hybrid"],
    },

    jobUrl: {
      type: String,
      trim: true,
    },

    salary: {
      type: String,
      trim: true,
    },

    appliedDate: {
      type: Date,
      required: true,
      default: Date.now,
    },

    status: {
      type: String,
      enum: [
        "Saved",
        "Applied",
        "Interview",
        "Offer",
        "Rejected",
        "Withdrawn",
      ],
      default: "Applied",
    },

    notes: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Optimize queries for individual users and recent applications.
jobApplicationSchema.index({ user: 1, createdAt: -1 });

const JobApplication = mongoose.model<IJobApplication>(
  "JobApplication",
  jobApplicationSchema
);

export default JobApplication;
