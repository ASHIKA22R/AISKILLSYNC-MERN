import { Router } from "express";
import { protect } from "../middleware/auth.js";
import { interviewQuestions, interviewFeedback } from "../controllers/ai.controller.js";
const router = Router();
router.post("/questions", protect, interviewQuestions);
router.post("/feedback", protect, interviewFeedback);
export default router;
