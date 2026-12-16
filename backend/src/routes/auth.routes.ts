
import { Router } from "express";
import { register } from "../controllers/auth.controller";
import { validateRegister } from "../middleware/validateRegister";

const router = Router();

// POST /api/auth/register
router.post("/register", validateRegister, register);

export default router;
