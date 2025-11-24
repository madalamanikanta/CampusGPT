// MongoDB connection helper using mongoose

import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/campusgpt";

export default function connectDB() {
  mongoose
    .connect(MONGODB_URI, {
      // options recommended by mongoose defaults
    })
    .then(() => console.log("MongoDB connected"))
    .catch((err) => {
      console.error("MongoDB connection error:", err);
      process.exit(1);
    });
}
