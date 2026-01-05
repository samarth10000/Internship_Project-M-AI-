import express from "express";
import { requireAuth } from "../middlewares/auth.middleware.js";
import {
  getUserProfile,
  getUserBlogs,
} from "../controllers/user.controller.js";

const router = express.Router();

router.get("/profile", requireAuth, getUserProfile);
router.get("/blogs", requireAuth, getUserBlogs);

export default router;
