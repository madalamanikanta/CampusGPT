// Entry point: sets up Express, connects to MongoDB and mounts routes.
// Run: node index.js  (or npm start)

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

import connectDB from "./config/db.js";

// Import routes
import timetableRoutes from "./routes/timetableRoutes.js";
import notesRoutes from "./routes/notesRoutes.js";
import deadlineRoutes from "./routes/deadlineRoutes.js";
import planRoutes from "./routes/planRoutes.js";

// Connect to DB
connectDB();

const app = express();
app.use(cors());
app.use(express.json()); // parse JSON bodies

// Health check
app.get("/health", (req, res) => res.json({ ok: true, time: new Date() }));

// API route mounting
app.use("/api/timetable", timetableRoutes);
app.use("/api/notes", notesRoutes);
app.use("/api/deadlines", deadlineRoutes);
app.use("/api/plan", planRoutes);

// Simple events / deadlines access used by frontend dashboard
import Event from "./models/Event.js";
import Deadline from "./models/Deadline.js";
import StudyPlan from "./models/StudyPlan.js";

app.get("/api/events", async (req, res) => {
  try {
    const { from, to } = req.query;
    const q = {};
    if (from || to) q.startTime = {};
    if (from) q.startTime.$gte = new Date(from);
    if (to) q.startTime.$lte = new Date(to);
    const events = await Event.find(q).sort({ startTime: 1 }).limit(200);
    res.json(events);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch events" });
  }
});

app.get("/api/deadlines", async (req, res) => {
  try {
    const deadlines = await Deadline.find().sort({ dueDate: 1 }).limit(200);
    res.json(deadlines);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch deadlines" });
  }
});

app.get("/api/plan/latest", async (req, res) => {
  try {
    const plan = await StudyPlan.findOne().sort({ createdAt: -1 });
    res.json(plan);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch study plan" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`CampusGPT server listening on port ${PORT}`);
});
