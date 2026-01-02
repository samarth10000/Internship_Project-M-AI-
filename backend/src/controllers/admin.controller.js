import prisma from "../lib/prisma.js";
import { generateToken } from "../utils/jwt.js";

/* ----------------------------------------
   ADMIN LOGIN
----------------------------------------- */
export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Basic validation
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    // Correct credential check ✅
    if (
      email !== process.env.ADMIN_EMAIL ||
      password !== process.env.ADMIN_PASSWORD
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid admin credentials",
      });
    }

    // Generate admin token with role
    const token = generateToken({
      email,
      role: "admin",
    });

    return res.status(200).json({
      success: true,
      message: "Admin login successful",
      token,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ----------------------------------------
   GET ALL BLOGS (ADMIN ACCESS)
----------------------------------------- */
export const getAllBlogsAdmin = async (req, res, next) => {
  try {
    const blogs = await prisma.blog.findMany({
      orderBy: {
        createdAt: "desc",
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    return res.status(200).json({
      success: true,
      blogs,
    });
  } catch (error) {
    next(error);
  }
};

/* ----------------------------------------
   ADMIN DELETE ANY BLOG
----------------------------------------- */
export const deleteBlogAdmin = async (req, res, next) => {
  try {
    const { id } = req.params;

    const blog = await prisma.blog.findUnique({
      where: { id },
    });

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    await prisma.blog.delete({
      where: { id },
    });

    return res.status(200).json({
      success: true,
      message: "Blog deleted successfully by admin",
    });
  } catch (error) {
    next(error);
  }
};

/* ----------------------------------------
   ADMIN UPDATE ANY BLOG
----------------------------------------- */
export const updateBlogAdmin = async (req, res, next) => {
  try {
    const { id } = req.params;
    let { title, excerpt, content, published } = req.body;

    const blog = await prisma.blog.findUnique({
      where: { id },
    });

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    // Convert published string → boolean if provided
    if (published !== undefined) {
      published = published === "true" || published === true;
    }

    const coverImage = req.file
      ? `/uploads/${req.file.filename}`
      : blog.coverImage;

    const updatedBlog = await prisma.blog.update({
      where: { id },
      data: {
        title: title ?? blog.title,
        excerpt: excerpt ?? blog.excerpt,
        content: content ?? blog.content,
        coverImage,
        published: published !== undefined ? published : blog.published,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Blog updated successfully by admin",
      blog: updatedBlog,
    });
  } catch (error) {
    next(error);
  }
};
