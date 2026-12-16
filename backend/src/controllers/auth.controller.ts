
import type { RequestHandler } from "express";
import bcrypt from "bcryptjs";
import User from "../models/user.model";
import type { RegisterInput } from "../validators/auth.validator";

export const register: RequestHandler = async (req, res): Promise<void> => {
  try {
    const { name, email, password } = req.body as RegisterInput;

    // Check whether the email is already registered
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      res.status(409).json({
        success: false,
        message: "Email is already registered",
      });
      return;
    }

    // Hash the password before saving
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user in MongoDB
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    // Never return the password to the frontend
    res.status(201).json({
      success: true,
      message: "Registration successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
      },
    });
  } catch (error: unknown) {
    // Handle MongoDB duplicate-key errors
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === 11000
    ) {
      res.status(409).json({
        success: false,
        message: "Email is already registered",
      });
      return;
    }

    console.error("Registration error:", error);

    res.status(500).json({
      success: false,
      message: "Registration failed. Please try again.",
    });
  }
};
