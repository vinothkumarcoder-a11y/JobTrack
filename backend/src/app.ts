
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.routes";
import jobApplicationRoutes from "./routes/jobApplication.routes";
import applicationActivityRoutes from "./routes/applicationActivity.routes";

const app = express();

// Middleware
const allowedOrigins = [
  "http://localhost:3000",
  "https://jobtrack-life.vercel.app",
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Health check API
app.get("/api/health", (req, res) => {
    console.log("Health check endpoint hit",req.method, req.url);
  res.status(200).json({
    success: true,
    message: "JobTrack backend is running!",
  });
});

// Authentication routes
app.use("/api/auth", authRoutes);
app.use("/api/applications", jobApplicationRoutes);
app.use("/api/activities", applicationActivityRoutes);

export default app;