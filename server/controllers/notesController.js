// Handles notes upload or raw text submission. Extracts text, calls studyAgent, saves FlashcardSet.

import multer from "multer";
import { extractTextFromPDF } from "../services/pdfService.js";
import { generateSummaryAndFlashcards } from "../agents/studyAgent.js";
import FlashcardSet from "../models/FlashcardSet.js";

const upload = multer({ storage: multer.memoryStorage() });

export { upload };

// POST /api/notes/upload
// Accepts either a file (req.file) or raw text in req.body.text
export async function uploadNotesHandler(req, res) {
  try {
    let noteText = "";

    if (req.file) {
      noteText = await extractTextFromPDF(req.file.buffer);
    } else if (req.body && req.body.text) {
      noteText = req.body.text;
    } else {
      return res.status(400).json({ error: "No file or text provided" });
    }

    const sourceName = req.file?.originalname || req.body?.sourceName || "inline-text";

    const result = await generateSummaryAndFlashcards(noteText, { sourceName });

    // Save as FlashcardSet
    const fc = new FlashcardSet({
      sourceName,
      summary: result.summary,
      flashcards: result.flashcards || [],
      quizQuestions: result.quizQuestions || []
    });
    await fc.save();

    res.json({ success: true, set: fc });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to process notes" });
  }
}

// GET /api/notes/list
export async function listFlashcardSetsHandler(req, res) {
  try {
    const sets = await FlashcardSet.find().sort({ createdAt: -1 }).limit(200);
    res.json(sets);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch flashcard sets" });
  }
}

// GET /api/notes/:id
export async function getFlashcardSetHandler(req, res) {
  try {
    const set = await FlashcardSet.findById(req.params.id);
    if (!set) return res.status(404).json({ error: "Not found" });
    res.json(set);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch flashcard set" });
  }
}
