// Creates a study plan by distributing topics over days until examDate

import StudyPlan from "../models/StudyPlan.js";

/**
 * Simple planner:
 * - days = number of days between today and examDate (inclusive)
 * - evenly distribute topics across days
 * - each day gets 1+ tasks like "Study: <topic>"
 */

export async function createPlan(req, res) {
  try {
    const { examName, examDate, topics } = req.body;
    if (!examName || !examDate || !topics || !Array.isArray(topics)) {
      return res.status(400).json({ error: "examName, examDate and topics[] are required" });
    }

    const exam = new Date(examDate);
    const today = new Date();
    // zero time of today
    const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    if (exam < start) return res.status(400).json({ error: "examDate must be in the future" });

    const daysDiff = Math.max(1, Math.ceil((exam - start) / (24 * 3600 * 1000)));
    const plan = [];

    // distribute topics across days roughly evenly
    for (let d = 0; d <= daysDiff; d++) {
      const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + d);
      plan.push({ date, tasks: [] });
    }

    // assign topics in round-robin
    let idx = 0;
    for (const t of topics) {
      plan[idx % plan.length].tasks.push(`Study: ${t}`);
      idx++;
    }

    // if some days still empty, add review tasks
    for (const day of plan) {
      if (day.tasks.length === 0) day.tasks.push("Review previous topics / solve problems");
    }

    const sp = new StudyPlan({
      examName,
      examDate: exam,
      topics,
      plan
    });
    await sp.save();
    res.json(sp);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create plan" });
  }
}

export async function getLatestPlan(req, res) {
  try {
    const plan = await StudyPlan.findOne().sort({ createdAt: -1 });
    res.json(plan);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch plan" });
  }
}
