import cors from "cors";

const corsMiddleware = () =>
  cors({
    origin: "http://localhost:5173", // React frontend
    credentials: true, // IMPORTANT for cookies
  });

export default corsMiddleware;
