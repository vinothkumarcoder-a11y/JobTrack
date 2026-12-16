
import type { RequestHandler } from "express";
import { registerSchema } from "../validators/auth.validator";

export const validateRegister: RequestHandler = (
  req,
  res,
  next
): void => {
  const result = registerSchema.safeParse(req.body);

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

  // Replace request body with validated and normalized data
  req.body = result.data;

  next();
};
