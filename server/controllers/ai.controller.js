import { askGroq } from "../services/groq.service.js";

const careerSystem = "You are an experienced career coach and software hiring skills analyst. Be practical, honest, inclusive, and specific. Return valid JSON only.";
const list = (v) => Array.isArray(v) ? v.map(x => String(x).trim()).filter(Boolean) : [];

export async function analyzeResumeText(text) {
  return askGroq({
    system: careerSystem,
    prompt: `Analyze this resume text. Do not invent facts. Return JSON with keys: summary (string), skills (array of strings), education (array of strings), experienceHighlights (array of strings), suggestedRoles (array of strings), improvements (array of strings). Resume:\n${text.slice(0, 18000)}`
  });
}

export async function skillGap(req, res, next) {
  try {
    const { currentSkills = [], jobDescription = "", targetRole = "" } = req.body;
    if (!jobDescription.trim()) return res.status(400).json({ message: "Job description is required" });
    const result = await askGroq({
      system: careerSystem,
      prompt: `Compare the candidate's skills with the job requirements. Do not claim the candidate has skills not listed. Return JSON keys: targetRole, matchedSkills (array), missingSkills (array), partialSkills (array), recommendations (array of {skill, reason, priority, suggestedPractice}), matchPercentage (number 0-100), explanation (string). Candidate skills: ${JSON.stringify(list(currentSkills))}. Target role: ${targetRole}. Job description: ${jobDescription.slice(0, 12000)}`
    });
    res.json(result);
  } catch (e) { next(e); }
}

export async function roadmap(req, res, next) {
  try {
    const { targetRole, currentSkills = [], missingSkills = [], hoursPerWeek = 6 } = req.body;
    if (!targetRole) return res.status(400).json({ message: "Target role is required" });
    const result = await askGroq({
      system: careerSystem,
      prompt: `Create a realistic learning roadmap for a student targeting ${targetRole}. Current skills: ${JSON.stringify(list(currentSkills))}. Gaps: ${JSON.stringify(list(missingSkills))}. Available study time: ${hoursPerWeek} hours/week. Return JSON keys: title, durationWeeks (number), overview, milestones (array of {week, title, goals (array), resources (array of {name, url, type}), project, completionCriteria (array)}). Prefer free official documentation and reputable resources; if unsure of an exact URL, use an empty string.`
    });
    res.json(result);
  } catch (e) { next(e); }
}

export async function generateAssessment(req, res, next) {
  try {
    const { topic, difficulty = "beginner", count = 5 } = req.body;
    if (!topic) return res.status(400).json({ message: "Topic is required" });
    const result = await askGroq({
      system: "You create fair technical learning assessments. Return valid JSON only.",
      prompt: `Generate ${Math.min(Math.max(Number(count) || 5, 1), 10)} ${difficulty} questions about ${topic}. Return JSON key questions: array of {id, question, options (array of 4 strings), correctAnswer (0-based index), explanation}.`
    });
    res.json(result);
  } catch (e) { next(e); }
}

export async function evaluateAnswer(req, res, next) {
  try {
    const { question, expectedAnswer, userAnswer } = req.body;
    if (!question || !userAnswer) return res.status(400).json({ message: "Question and answer are required" });
    const result = await askGroq({
      system: "You are a supportive technical evaluator. Assess reasoning fairly and explain corrections. Return valid JSON only.",
      prompt: `Evaluate this answer. Question: ${question}. Reference answer: ${expectedAnswer || "Generate an appropriate reference answer"}. Student answer: ${userAnswer}. Return JSON keys: score (0-10), verdict, strengths (array), improvements (array), sampleAnswer.`
    });
    res.json(result);
  } catch (e) { next(e); }
}

export async function interviewQuestions(req, res, next) {
  try {
    const { role, type = "mixed", experience = "fresher" } = req.body;
    if (!role) return res.status(400).json({ message: "Role is required" });
    const result = await askGroq({
      system: "You are an interview coach. Return valid JSON only.",
      prompt: `Generate 8 ${type} interview questions for a ${experience} candidate applying for ${role}. Return JSON keys questions: array of {id, category, question, whatInterviewerAssesses, answerTips}.`
    });
    res.json(result);
  } catch (e) { next(e); }
}

export async function interviewFeedback(req, res, next) {
  try {
    const { question, answer, role } = req.body;
    if (!question || !answer) return res.status(400).json({ message: "Question and answer are required" });
    const result = await askGroq({
      system: "You are a constructive interview coach. Return valid JSON only.",
      prompt: `Give feedback for a ${role || "job"} interview answer. Question: ${question}. Answer: ${answer}. Return JSON keys: score (0-10), overallFeedback, strengths (array), improvements (array), suggestedAnswer, nextPractice (array).`
    });
    res.json(result);
  } catch (e) { next(e); }
}
