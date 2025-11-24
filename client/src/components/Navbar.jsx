import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="header-title">CampusGPT</div>
      <Link to="/">Dashboard</Link>
      <Link to="/timetable">Timetable</Link>
      <Link to="/notes">Notes</Link>
      <Link to="/deadlines">Deadlines</Link>
      <Link to="/plan">Study Plan</Link>
    </nav>
  );
}
