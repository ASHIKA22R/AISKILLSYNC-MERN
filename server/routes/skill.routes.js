import { Router } from "express";
import { protect } from "../middleware/auth.js";
import { skillGap } from "../controllers/ai.controller.js";
const router = Router();
router.post("/gap", protect, skillGap);
export default router;
