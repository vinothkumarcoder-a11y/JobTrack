
import type { RequestHandler } from "express";
import { z } from "zod";

export const validateJobApplication = (
  schema: z.ZodType
): RequestHandler => {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: result.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      });
      return;
    }

    // Replace request body with validated and parsed data.
    req.body = result.data;

    next();
  };
};
