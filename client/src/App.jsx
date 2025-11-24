import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import UploadTimetable from "./pages/UploadTimetable";
import UploadNotes from "./pages/UploadNotes";
import Deadlines from "./pages/Deadlines";
import StudyPlan from "./pages/StudyPlan";

export default function App() {
  return (
    <div>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/timetable" element={<UploadTimetable />} />
          <Route path="/notes" element={<UploadNotes />} />
          <Route path="/deadlines" element={<Deadlines />} />
          <Route path="/plan" element={<StudyPlan />} />
        </Routes>
      </div>
    </div>
  );
}
