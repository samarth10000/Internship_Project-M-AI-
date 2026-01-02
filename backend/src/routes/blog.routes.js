import { Router } from "express";
import { requireAuth } from "../middlewares/auth.middleware.js";
import { upload } from "../uploads/middleware/upload.middleware.js";
import {
  createBlog,
  getAllBlogs,
  getBlogBySlug,
  deleteBlog,
} from "../controllers/blog.controller.js";

const router = Router();

/* ---------- Public ---------- */
router.get("/", getAllBlogs);
router.get("/:slug", getBlogBySlug);

/* ---------- Protected ---------- */

// ✅ Create blog (logged-in users only)
router.post("/", requireAuth, upload.single("coverImage"), createBlog);

// ✅ Delete own blog (author only)
router.delete("/:id", requireAuth, deleteBlog);

export default router;
