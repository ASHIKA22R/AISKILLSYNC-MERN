import { Router } from "express";
import { protect } from "../middleware/auth.js";
import { roadmap } from "../controllers/ai.controller.js";
const router = Router();
router.post("/generate", protect, roadmap);
export default router;
