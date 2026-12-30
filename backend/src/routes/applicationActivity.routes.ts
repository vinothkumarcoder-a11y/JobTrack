import { Router } from "express";

import { authenticate } from "../middleware/auth.middleware";
import {
  getApplicationActivities,
} from "../controllers/applicationActivity.controller";

const router = Router();

router.use(authenticate);

router.get(
  "/:applicationId",
  getApplicationActivities
);

export default router;