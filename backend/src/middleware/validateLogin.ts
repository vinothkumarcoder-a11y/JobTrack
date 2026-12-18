import type { RequestHandler } from "express";
import { loginSchema } from "../validators/auth.validator";

export const validateLogin: RequestHandler = (req, res, next): void => {
  const result = loginSchema.safeParse(req.body);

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

  req.body = result.data;
  next();
};