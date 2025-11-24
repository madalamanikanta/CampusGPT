// Simple LLM client wrapper. If OPENAI_API_KEY is provided, it will call OpenAI's completion API (chat).
// Otherwise it will return null and agents should fallback to non-LLM behavior.
// This keeps the code testable with or without an API key.

import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

const OPENAI_API_KEY = process.env.OPENAI_API_KEY || "";
const OPENAI_API_URL = process.env.OPENAI_API_URL || "https://api.openai.com/v1/chat/completions";

// askLLM(prompt, options) -> returns string (model output)
export async function askLLM(prompt, { model = "gpt-4o-mini", max_tokens = 800 } = {}) {
  if (!OPENAI_API_KEY) {
    // No key provided — caller should handle fallback behavior
    console.warn("No OPENAI_API_KEY set — llmClient.askLLM will return null (use stubbed behavior).");
    return null;
  }

  try {
    const resp = await axios.post(
      OPENAI_API_URL,
      {
        model,
        messages: [
          { role: "system", content: "You are a helpful assistant that outputs JSON when asked." },
          { role: "user", content: prompt }
        ],
        max_tokens
      },
      {
        headers: {
          Authorization: `Bearer ${OPENAI_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    // Extract assistant message
    const msg = resp.data?.choices?.[0]?.message?.content;
    return msg || null;
  } catch (err) {
    console.error("LLM request failed:", err?.response?.data || err.message);
    return null;
  }
}
