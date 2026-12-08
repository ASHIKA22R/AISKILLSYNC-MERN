import express from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";
import authRoutes from "./routes/auth.routes.js";
import resumeRoutes from "./routes/resume.routes.js";
import skillRoutes from "./routes/skill.routes.js";
import roadmapRoutes from "./routes/roadmap.routes.js";
import assessmentRoutes from "./routes/assessment.routes.js";
import interviewRoutes from "./routes/interview.routes.js";

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json({ limit: "1mb" }));
app.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: 120 }));
app.get("/api/health", (_req, res) => res.json({ status: "ok", service: "AI SkillSync API" }));
app.use("/api/auth", authRoutes);
app.use("/api/resume", resumeRoutes);
app.use("/api/skills", skillRoutes);
app.use("/api/roadmap", roadmapRoutes);
app.use("/api/assessment", assessmentRoutes);
app.use("/api/interview", interviewRoutes);
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || "Internal server error" });
});
export default app;
