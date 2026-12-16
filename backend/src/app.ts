
import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes";

const app = express();

// Middleware
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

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

export default app;