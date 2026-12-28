
import { z } from "zod";

// Supported application statuses
const applicationStatuses = [
  "Saved",
  "Applied",
  "Interview",
  "Offer",
  "Rejected",
  "Withdrawn",
] as const;

// Supported employment types
const employmentTypes = [
  "Full-time",
  "Part-time",
  "Contract",
  "Internship",
  "Freelance",
] as const;

// Supported work modes
const workModes = [
  "Remote",
  "On-site",
  "Hybrid",
] as const;

// Validate YYYY-MM-DD and reject impossible dates.
const dateSchema = z
  .string()
  .regex(
    /^\d{4}-\d{2}-\d{2}$/,
    "Applied date must be in YYYY-MM-DD format"
  )
  .refine((value) => {
    const date = new Date(`${value}T00:00:00.000Z`);
    return (
      !Number.isNaN(date.getTime()) &&
      date.toISOString().slice(0, 10) === value
    );
  }, "Please provide a valid applied date");

// Common application fields
const jobApplicationFields = {
  companyName: z
    .string()
    .trim()
    .min(2, "Company name must contain at least 2 characters")
    .max(100, "Company name cannot exceed 100 characters"),

  jobTitle: z
    .string()
    .trim()
    .min(2, "Job title must contain at least 2 characters")
    .max(100, "Job title cannot exceed 100 characters"),

  location: z
    .string()
    .trim()
    .max(100, "Location cannot exceed 100 characters")
    .optional(),

  employmentType: z
    .enum(employmentTypes)
    .optional(),

  workMode: z
    .enum(workModes)
    .optional(),

  jobUrl: z
    .union([
      z.string().trim().url("Please enter a valid job URL"),
      z.literal(""),
    ])
    .optional(),

  salary: z
    .string()
    .trim()
    .max(50, "Salary cannot exceed 50 characters")
    .optional(),

  appliedDate: dateSchema,

  status: z
    .enum(applicationStatuses)
    .default("Applied"),

  notes: z
    .string()
    .trim()
    .max(1000, "Notes cannot exceed 1000 characters")
    .optional(),
};

// Create application validation
export const createJobApplicationSchema = z
  .object(jobApplicationFields)
  .strict();

// Update application validation
export const updateJobApplicationSchema = z
  .object(jobApplicationFields)
  .partial()
  .strict()
  .refine(
    (data) => Object.keys(data).length > 0,
    "Please provide at least one field to update"
  );

// TypeScript types generated from Zod schemas
export type CreateJobApplicationInput = z.infer<
  typeof createJobApplicationSchema
>;

export type UpdateJobApplicationInput = z.infer<
  typeof updateJobApplicationSchema
>;
