// Deadline model: assignment / lab / project deadlines

import mongoose from "mongoose";
const { Schema } = mongoose;

const DeadlineSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: false },
  title: String,
  course: String,
  dueDate: Date,
  notes: String,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Deadline", DeadlineSchema);
