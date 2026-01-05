import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";
import blogRoutes from "./routes/blog.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import userRoutes from "./routes/user.routes.js";
import errorMiddleware from "./middlewares/error.middleware.js";

const app = express();
const PORT = process.env.PORT || 3000;

/* -------------------- Global Middlewares -------------------- */
app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// Serve uploaded images
app.use("/uploads", express.static("src/uploads"));

/* -------------------- Routes -------------------- */
app.get("/", (req, res) => {
  res.json({ message: "API is running 🚀" });
});

// Auth
app.use("/api/auth", authRoutes);

// User Profile
app.use("/api/user", userRoutes);

// Blogs
app.use("/api/blogs", blogRoutes);

// Admin
app.use("/api/admin", adminRoutes);

/* -------------------- Error Handler -------------------- */
app.use(errorMiddleware);

/* -------------------- Server -------------------- */
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
