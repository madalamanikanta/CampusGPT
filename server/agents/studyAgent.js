// studyAgent: generate summary, flashcards and quizzes from text
// Uses LLM if available; otherwise returns a simple stub (short summary and sample flashcards).

import { askLLM } from "../services/llmClient.js";

/**
 * generateSummaryAndFlashcards(noteText, {sourceName})
 * returns: { summary: string, flashcards: [{question,answer}], quizQuestions: [{question,options,correctIndex}] }
 */
export async function generateSummaryAndFlashcards(noteText, { sourceName = "notes" } = {}) {
  if (!noteText || noteText.trim().length === 0) {
    return {
      summary: "No content provided.",
      flashcards: [],
      quizQuestions: []
    };
  }

  const prompt = `You are an assistant that helps students study.
Given the following notes/text, produce JSON with:
{
  "summary": "3-5 concise bullet points summarizing the content",
  "flashcards": [{"question":"", "answer":""}, ...]  // produce 8-12 flashcards
  "quizQuestions": [{"question":"", "options":["A","B","C","D"], "correctIndex": 0}, ...] // produce 5-8 MCQs
}
Respond with ONLY valid JSON.

Text:
-----
${noteText}
-----`;

  const llmResp = await askLLM(prompt, { model: "gpt-4o-mini", max_tokens: 1000 });
  if (llmResp) {
    try {
      const jsonStart = llmResp.indexOf("{");
      const jsonText = jsonStart >= 0 ? llmResp.slice(jsonStart) : llmResp;
      const parsed = JSON.parse(jsonText);
      // Basic validation and defaults
      parsed.summary = parsed.summary || "Summary not available.";
      parsed.flashcards = parsed.flashcards || [];
      parsed.quizQuestions = parsed.quizQuestions || [];
      return parsed;
    } catch (err) {
      console.warn("LLM returned non-JSON or parsing failed. Falling back to stub.");
    }
  }

  // Stub fallback: very simple summary + 5 flashcards + 5 quiz questions
  const sentences = noteText.split(/[\.\n]/).map(s => s.trim()).filter(Boolean);
  const summaryPoints = sentences.slice(0, 5).map(s => (s.length > 200 ? s.slice(0, 197) + "..." : s));
  const flashcards = [];
  for (let i = 0; i < Math.min(6, sentences.length); i++) {
    flashcards.push({
      question: `What is the main point of: "${sentences[i].slice(0, 80)}"?`,
      answer: sentences[i].slice(0, 400)
    });
  }
  const quizQuestions = [];
  for (let i = 0; i < Math.min(5, sentences.length); i++) {
    quizQuestions.push({
      question: `Which statement best matches: "${sentences[i].slice(0, 80)}"?`,
      options: [
        sentences[i].slice(0, 80),
        "A related but incorrect fact",
        "Irrelevant sentence",
        "None of the above"
      ],
      correctIndex: 0
    });
  }

  return {
    summary: summaryPoints.join("\n- "),
    flashcards,
    quizQuestions
  };
}
