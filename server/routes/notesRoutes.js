// routes for notes upload & flashcard sets

import express from "express";
import { upload as fileUpload, uploadNotesHandler, listFlashcardSetsHandler, getFlashcardSetHandler } from "../controllers/notesController.js";

const router = express.Router();

// POST file upload (field 'file') or JSON { text: "..." }
router.post("/upload", fileUpload.single("file"), uploadNotesHandler);

// List and get flashcard sets
router.get("/list", listFlashcardSetsHandler);
router.get("/:id", getFlashcardSetHandler);

export default router;
