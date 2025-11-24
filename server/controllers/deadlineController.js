// CRUD for deadlines

import Deadline from "../models/Deadline.js";

export async function createDeadline(req, res) {
  try {
    const { title, course, dueDate, notes } = req.body;
    if (!title || !dueDate) return res.status(400).json({ error: "title and dueDate required" });
    const d = new Deadline({
      title,
      course,
      dueDate: new Date(dueDate),
      notes
    });
    await d.save();
    res.json(d);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create deadline" });
  }
}

export async function listDeadlines(req, res) {
  try {
    const deadlines = await Deadline.find().sort({ dueDate: 1 }).limit(500);
    res.json(deadlines);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to list deadlines" });
  }
}

export async function updateDeadline(req, res) {
  try {
    const id = req.params.id;
    const body = req.body;
    const d = await Deadline.findByIdAndUpdate(id, body, { new: true });
    if (!d) return res.status(404).json({ error: "Not found" });
    res.json(d);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update deadline" });
  }
}

export async function deleteDeadline(req, res) {
  try {
    const id = req.params.id;
    const d = await Deadline.findByIdAndDelete(id);
    if (!d) return res.status(404).json({ error: "Not found" });
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete deadline" });
  }
}
