import prisma from "../lib/prisma.js";

/* ================= GET LOGGED IN USER PROFILE ================= */
export const getUserProfile = async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });

    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
};

/* ================= GET LOGGED IN USER BLOGS ================= */
export const getUserBlogs = async (req, res, next) => {
  try {
    const blogs = await prisma.blog.findMany({
      where: { authorId: req.user.id },
      orderBy: { createdAt: "desc" },
    });

    res.status(200).json(blogs);
  } catch (error) {
    next(error);
  }
};
