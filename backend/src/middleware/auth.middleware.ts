import type { RequestHandler } from "express";
import jwt from "jsonwebtoken";

export const authenticate: RequestHandler = (req, res, next): void => {
  try {
    const token = req.cookies?.jobtrack_token;

    // Check whether the authentication cookie exists
    if (!token) {
      res.status(401).json({
        success: false,
        message: "Authentication required. Please log in.",
      });
      return;
    }

    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      console.error("JWT_SECRET is missing");

      res.status(500).json({
        success: false,
        message: "Server configuration error",
      });
      return;
    }

    // Verify JWT token
    const decoded = jwt.verify(token, jwtSecret);

    // Validate the token payload
    if (
      typeof decoded === "string" ||
      typeof decoded.userId !== "string"
    ) {
      res.status(401).json({
        success: false,
        message: "Invalid authentication token",
      });
      return;
    }

    // Attach authenticated user information to the request
    req.user = {
      userId: decoded.userId,
    };

    next();
  } catch (error: unknown) {
    res.status(401).json({
      success: false,
      message: "Invalid or expired authentication token",
    });
  }
};