// Event model: classes / exams / other time-based events

import mongoose from "mongoose";
const { Schema } = mongoose;

const EventSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: false },
  title: String,
  type: { type: String, enum: ["class", "exam", "other"], default: "other" },
  startTime: Date,
  endTime: Date,
  location: String,
  source: String // e.g., timetable-pdf | manual
});

export default mongoose.model("Event", EventSchema);
