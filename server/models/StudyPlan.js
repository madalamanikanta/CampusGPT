// Study plan model: tasks divided across dates

import mongoose from "mongoose";
const { Schema } = mongoose;

const DayPlanSchema = new Schema({
  date: Date,
  tasks: [String]
}, { _id: false });

const StudyPlanSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: false },
  examName: String,
  examDate: Date,
  topics: [String],
  plan: [DayPlanSchema],
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("StudyPlan", StudyPlanSchema);
