import type { Request, Response } from "express";

import mongoose from "mongoose";
import ApplicationActivity from "../models/applicationActivity.model";

export const getApplicationActivities = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user?.userId;
    const applicationId = req.params.applicationId;

    if (typeof applicationId !== "string") {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID",
      });
    }

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    // Validate application ID
    if (!mongoose.Types.ObjectId.isValid(applicationId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID",
      });
    }

    // Retrieve activities belonging to this user and application
    const activities = await ApplicationActivity.find({
      user: userId,
      application: applicationId,
    }).sort({ createdAt: 1 });

    return res.status(200).json({
      success: true,
      count: activities.length,
      activities,
    });
  } catch (error) {
    console.error("Get application activities error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve application activities",
    });
  }
};