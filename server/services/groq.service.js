import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
const model = process.env.GROQ_MODEL || "llama-3.3-70b-versatile";

export async function askGroq({ system, prompt, json = true }) {
  if (!process.env.GROQ_API_KEY) {
    const error = new Error("GROQ_API_KEY is not configured in server/.env");
    error.status = 503;
    throw error;
  }
  const completion = await groq.chat.completions.create({
    model,
    temperature: 0.2,
    max_tokens: 2500,
    response_format: json ? { type: "json_object" } : undefined,
    messages: [
      { role: "system", content: system },
      { role: "user", content: prompt }
    ]
  });
  const content = completion.choices?.[0]?.message?.content || "";
  if (!json) return content;
  try { return JSON.parse(content); }
  catch { throw new Error("AI returned invalid JSON. Please retry."); }
}
