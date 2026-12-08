import { Router } from "express";
import { protect } from "../middleware/auth.js";
import { generateAssessment, evaluateAnswer } from "../controllers/ai.controller.js";
const router = Router();
router.post("/generate", protect, generateAssessment);
router.post("/evaluate", protect, evaluateAnswer);
export default router;
