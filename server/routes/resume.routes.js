import { Router } from "express";
import multer from "multer";
import { protect } from "../middleware/auth.js";
import { analyzeResume } from "../controllers/resume.controller.js";
const router = Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } });
router.post("/analyze", protect, upload.single("resume"), analyzeResume);
export default router;
