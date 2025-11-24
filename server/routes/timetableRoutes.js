// routes for timetable upload

import express from "express";
import { upload, uploadTimetableHandler } from "../controllers/timetableController.js";
const router = express.Router();

// POST /api/timetable/upload  (multipart/form-data, field name: file)
router.post("/upload", upload.single("file"), uploadTimetableHandler);

export default router;
