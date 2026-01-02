import express from "express";
import { requireAdmin } from "../middlewares/admin.middleware.js";
import { upload } from "../uploads/middleware/upload.middleware.js"; // Changed path
import {
  adminLogin,
  getAllBlogsAdmin,
  deleteBlogAdmin,
  updateBlogAdmin,
} from "../controllers/admin.controller.js";

const router = express.Router();

router.post("/login", adminLogin);
router.get("/blogs", requireAdmin, getAllBlogsAdmin);
router.delete("/blogs/:id", requireAdmin, deleteBlogAdmin);
router.put(
  "/blogs/:id",
  requireAdmin,
  upload.single("coverImage"),
  updateBlogAdmin
);

export default router;
