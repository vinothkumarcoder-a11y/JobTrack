
import type { RequestHandler } from "express";
import mongoose from "mongoose";

import JobApplication from "../models/jobApplication.model";
import ApplicationActivity from "../models/applicationActivity.model";
import type {
  CreateJobApplicationInput,
  UpdateJobApplicationInput,
} from "../validators/jobApplication.validator";

// CREATE JOB APPLICATION
export const createJobApplication: RequestHandler = async (
  req,
  res
) => {
  try {
    const userId = req.user?.userId;

    if (!userId) {
      res.status(401).json({
        success: false,
        message: "Authentication required",
      });
      return;
    }

    const input = req.body as CreateJobApplicationInput;

    const application = await JobApplication.create({
      ...input,
      user: userId,
    });

    // Save initial application status in activity history
    await ApplicationActivity.create({
      user: userId,
      application: application._id,
      newStatus: application.status,
    });

    res.status(201).json({
      success: true,
      message: "Job application created successfully",
      application,
    });
  } catch (error: unknown) {
    console.error("Create application error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to create job application",
    });
  }
};

// GET ALL JOB APPLICATIONS
export const getAllJobApplications: RequestHandler = async (
  req,
  res
) => {
  try {
    const userId = req.user?.userId;

    if (!userId) {
      res.status(401).json({
        success: false,
        message: "Authentication required",
      });
      return;
    }

    const applications = await JobApplication.find({
      user: userId,
    }).sort({
      appliedDate: -1,
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: applications.length,
      applications,
    });
  } catch (error: unknown) {
    console.error("Get applications error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch job applications",
    });
  }
};

// GET SINGLE JOB APPLICATION
export const getJobApplicationById: RequestHandler = async (
  req,
  res
) => {
  try {
    const userId = req.user?.userId;
    const { id } = req.params;

    if (!userId) {
      res.status(401).json({
        success: false,
        message: "Authentication required",
      });
      return;
    }

    if (!mongoose.isValidObjectId(id)) {
      res.status(400).json({
        success: false,
        message: "Invalid application ID",
      });
      return;
    }

    const application = await JobApplication.findOne({
      _id: id,
      user: userId,
    });

    if (!application) {
      res.status(404).json({
        success: false,
        message: "Job application not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      application,
    });
  } catch (error: unknown) {
    console.error("Get application error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch job application",
    });
  }
};

// UPDATE JOB APPLICATION
export const updateJobApplication: RequestHandler = async (
  req,
  res
) => {
  try {
    const userId = req.user?.userId;
    const { id } = req.params;

    if (!userId) {
      res.status(401).json({
        success: false,
        message: "Authentication required",
      });
      return;
    }

    if (!mongoose.isValidObjectId(id)) {
      res.status(400).json({
        success: false,
        message: "Invalid application ID",
      });
      return;
    }

    const input = req.body as UpdateJobApplicationInput;

    // Find the existing application belonging to the logged-in user
    const existingApplication = await JobApplication.findOne({
      _id: id,
      user: userId,
    });

    if (!existingApplication) {
      return res.status(404).json({
        success: false,
        message: "Job application not found",
      });
    }

    // Update application
    const application = await JobApplication.findOneAndUpdate(
      {
        _id: id,
        user: userId,
      },
      {
        $set: input,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Job application not found",
      });
    }

    // Save activity only when status changes
    if (
      input.status &&
      existingApplication.status !== input.status
    ) {
      await ApplicationActivity.create({
        user: userId,
        application: application._id,
        previousStatus: existingApplication.status,
        newStatus: application.status,
      });
    }

    res.status(200).json({
      success: true,
      message: "Job application updated successfully",
      application,
    });
  } catch (error: unknown) {
    console.error("Update application error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update job application",
    });
  }
};

// DELETE JOB APPLICATION
export const deleteJobApplication: RequestHandler = async (
  req,
  res
) => {
  try {
    const userId = req.user?.userId;
    const { id } = req.params;

    if (!userId) {
      res.status(401).json({
        success: false,
        message: "Authentication required",
      });
      return;
    }

    if (!mongoose.isValidObjectId(id)) {
      res.status(400).json({
        success: false,
        message: "Invalid application ID",
      });
      return;
    }

    const application = await JobApplication.findOneAndDelete({
      _id: id,
      user: userId,
    });

    if (!application) {
      res.status(404).json({
        success: false,
        message: "Job application not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Job application deleted successfully",
    });
  } catch (error: unknown) {
    console.error("Delete application error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to delete job application",
    });
  }
};
