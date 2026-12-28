
import { Router } from "express";

import {
  createJobApplication,
  getAllJobApplications,
  getJobApplicationById,
  updateJobApplication,
  deleteJobApplication,
} from "../controllers/jobApplication.controller";

import { authenticate } from "../middleware/auth.middleware";
import { validateJobApplication } from "../middleware/validateJobApplication";

import {
  createJobApplicationSchema,
  updateJobApplicationSchema,
} from "../validators/jobApplication.validator";

const router = Router();

// All application routes require authentication.
router.use(authenticate);

// CREATE application
router.post(
  "/",
  validateJobApplication(createJobApplicationSchema),
  createJobApplication
);

// GET all applications
router.get("/", getAllJobApplications);

// GET single application
router.get("/:id", getJobApplicationById);

// UPDATE application
router.put(
  "/:id",
  validateJobApplication(updateJobApplicationSchema),
  updateJobApplication
);

// DELETE application
router.delete("/:id", deleteJobApplication);

export default router;
