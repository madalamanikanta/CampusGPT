// notifyAgent: simple helper to fetch upcoming events & deadlines
// For MVP we return lists for the dashboard; emailing can be added later.

import Event from "../models/Event.js";
import Deadline from "../models/Deadline.js";

// Get items due/starting within next `days` days
export async function getUpcomingItems({ days = 7 } = {}) {
  const now = new Date();
  const end = new Date(Date.now() + days * 24 * 3600 * 1000);

  const events = await Event.find({
    startTime: { $gte: now, $lte: end }
  }).sort({ startTime: 1 }).limit(50);

  const deadlines = await Deadline.find({
    dueDate: { $gte: now, $lte: end }
  }).sort({ dueDate: 1 }).limit(50);

  return { events, deadlines };
}
