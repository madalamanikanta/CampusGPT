// Handles timetable upload: accepts PDF, extracts text, calls scheduleAgent, saves events.

import multer from "multer";
import { extractTextFromPDF } from "../services/pdfService.js";
import { parseTimetableTextToEvents } from "../agents/scheduleAgent.js";
import Event from "../models/Event.js";

// Configure multer to store file in memory for simple parsing
const upload = multer({ storage: multer.memoryStorage() });

// Middleware to handle upload in route file
export { upload };

// Controller function to handle file buffer
export async function uploadTimetableHandler(req, res) {
  try {
    // multer puts file in req.file
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    const buffer = req.file.buffer;
    const text = await extractTextFromPDF(buffer);

    // parse to events using scheduleAgent
    const parsedEvents = await parseTimetableTextToEvents(text);

    // save events to DB
    const saved = [];
    for (const e of parsedEvents) {
      // ensure startTime exists
      if (!e.startTime) continue;
      const ev = new Event({
        title: e.title,
        type: e.type || "other",
        startTime: e.startTime,
        endTime: e.endTime || null,
        location: e.location || "",
        source: "timetable-pdf"
      });
      await ev.save();
      saved.push(ev);
    }

    res.json({ success: true, created: saved.length, events: saved });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to process timetable" });
  }
}
