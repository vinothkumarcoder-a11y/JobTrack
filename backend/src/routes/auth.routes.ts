import { Router } from "express";

import { authenticate } from "../middleware/auth.middleware";

import {
  register,
  login,
  logout,
  getMe,
} from "../controllers/auth.controller";

import { validateRegister } from "../middleware/validateRegister";
import { validateLogin } from "../middleware/validateLogin";

const router = Router();

router.post("/register", validateRegister, register);

router.post("/login", validateLogin, login);

router.get("/me", authenticate, getMe);

router.post("/logout", logout);

export default router;