import pdf from "pdf-parse";
import { analyzeResumeText } from "./ai.controller.js";

export async function analyzeResume(req, res, next) {
  try {
    if (!req.file) return res.status(400).json({ message: "Upload a PDF resume" });
    if (req.file.mimetype !== "application/pdf") return res.status(400).json({ message: "Only PDF files are supported" });
    if (req.file.size > 5 * 1024 * 1024) return res.status(400).json({ message: "PDF must be 5MB or smaller" });
    const parsed = await pdf(req.file.buffer);
    if (!parsed.text.trim()) return res.status(422).json({ message: "No readable text found. Use a text-based PDF." });
    const analysis = await analyzeResumeText(parsed.text);
    res.json({ fileName: req.file.originalname, pageCount: parsed.numpages, analysis });
  } catch (e) { next(e); }
}
