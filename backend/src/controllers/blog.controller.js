import prisma from "../lib/prisma.js";

/* ----------------------------------------
   CREATE BLOG (AUTH REQUIRED)
----------------------------------------- */
export const createBlog = async (req, res, next) => {
  try {
    let { title, slug, excerpt, content, published } = req.body;

    // Convert published string ("true" / "false") → boolean
    published = published === "true";

    // File handling (Multer)
    const coverImage = req.file ? `/uploads/${req.file.filename}` : null;

    // Validation
    if (!title || !slug || !excerpt || !content) {
      return res.status(400).json({
        message: "Title, slug, excerpt and content are required",
      });
    }

    // Slug uniqueness check
    const existingBlog = await prisma.blog.findUnique({
      where: { slug },
    });

    if (existingBlog) {
      return res.status(409).json({
        message: "Blog with this slug already exists",
      });
    }

    const blog = await prisma.blog.create({
      data: {
        title,
        slug,
        excerpt,
        content,
        coverImage,
        published, // now boolean
        authorId: req.user.id, // from requireAuth
      },
    });

    res.status(201).json({
      message: "Blog created successfully",
      blog,
    });
  } catch (error) {
    next(error);
  }
};

/* ----------------------------------------
   GET ALL BLOGS (PUBLIC)
----------------------------------------- */
export const getAllBlogs = async (req, res, next) => {
  try {
    const blogs = await prisma.blog.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
      include: {
        author: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    res.status(200).json(blogs);
  } catch (error) {
    next(error);
  }
};

/* ----------------------------------------
   GET SINGLE BLOG BY SLUG (PUBLIC)
----------------------------------------- */
export const getBlogBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;

    const blog = await prisma.blog.findUnique({
      where: { slug },
      include: {
        author: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    if (!blog || !blog.published) {
      return res.status(404).json({
        message: "Blog not found",
      });
    }

    res.status(200).json(blog);
  } catch (error) {
    next(error);
  }
};

/* ----------------------------------------
   DELETE BLOG (AUTH REQUIRED)
----------------------------------------- */
export const deleteBlog = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Check if blog exists
    const blog = await prisma.blog.findUnique({
      where: { id },
    });

    if (!blog) {
      return res.status(404).json({
        message: "Blog not found",
      });
    }

    // Authorization: only author can delete
    if (blog.authorId !== req.user.id) {
      return res.status(403).json({
        message: "You are not authorized to delete this blog",
      });
    }

    await prisma.blog.delete({
      where: { id },
    });

    res.status(200).json({
      message: "Blog deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
