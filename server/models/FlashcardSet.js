// Flashcard set created from notes upload

import mongoose from "mongoose";
const { Schema } = mongoose;

const FlashcardSchema = new Schema({
  question: String,
  answer: String
}, { _id: false });

const QuizQuestionSchema = new Schema({
  question: String,
  options: [String],
  correctIndex: Number
}, { _id: false });

const FlashcardSetSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: false },
  sourceName: String,
  summary: String,
  flashcards: [FlashcardSchema],
  quizQuestions: [QuizQuestionSchema],
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("FlashcardSet", FlashcardSetSchema);
