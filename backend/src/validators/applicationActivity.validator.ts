import { z } from "zod";

const applicationStatusSchema = z.enum([
  "Saved",
  "Applied",
  "Interview",
  "Offer",
  "Rejected",
  "Withdrawn",
]);

export const createApplicationActivitySchema = z
  .object({
    application: z
      .string()
      .regex(/^[0-9a-fA-F]{24}$/, "Invalid application ID"),

    previousStatus: applicationStatusSchema.optional(),

    newStatus: applicationStatusSchema,
  })
  .strict();

export type CreateApplicationActivityInput = z.infer<
  typeof createApplicationActivitySchema
>;