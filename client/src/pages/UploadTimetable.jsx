import React, { useState } from "react";
import axiosClient from "../api/axiosClient";

export default function UploadTimetable() {
  const [file, setFile] = useState(null);
  const [parsedEvents, setParsedEvents] = useState([]);
  const [loading, setLoading] = useState(false);

  async function handleUpload(e) {
    e.preventDefault();
    if (!file) return alert("Choose a PDF file first");
    setLoading(true);
    const form = new FormData();
    form.append("file", file);

    try {
      const res = await axiosClient.post("/api/timetable/upload", form, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      setParsedEvents(res.data.events || []);
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h2>Upload Timetable / Notice (PDF)</h2>
      <form onSubmit={handleUpload}>
        <div className="form-row">
          <input type="file" accept="application/pdf" onChange={e => setFile(e.target.files[0])} />
        </div>
        <div className="form-row">
          <button type="submit">{loading ? "Uploading..." : "Upload & Parse"}</button>
        </div>
      </form>

      <div>
        <h3>Parsed Events</h3>
        {parsedEvents.length === 0 && <div className="card">No events parsed yet.</div>}
        {parsedEvents.map(ev => (
          <div key={ev._id || ev.title + ev.startTime} className="card">
            <strong>{ev.title}</strong>
            <div className="small-muted">{ev.type} — {ev.location}</div>
            <div>Start: {ev.startTime ? new Date(ev.startTime).toString() : "N/A"}</div>
            <div>End: {ev.endTime ? new Date(ev.endTime).toString() : "N/A"}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
