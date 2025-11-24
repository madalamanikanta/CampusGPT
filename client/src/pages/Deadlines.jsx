import React, { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";
import DeadlineList from "../components/DeadlineList";

export default function Deadlines() {
  const [deadlines, setDeadlines] = useState([]);
  const [form, setForm] = useState({ title: "", course: "", dueDate: "", notes: "" });

  useEffect(() => {
    load();
  }, []);

  async function load() {
    try {
      const res = await axiosClient.get("/api/deadlines");
      setDeadlines(res.data || []);
    } catch (err) { console.error(err); }
  }

  async function handleCreate(e) {
    e.preventDefault();
    if (!form.title || !form.dueDate) return alert("Provide title and due date");
    try {
      await axiosClient.post("/api/deadlines", form);
      setForm({ title: "", course: "", dueDate: "", notes: "" });
      load();
    } catch (err) {
      console.error(err);
      alert("Failed to create");
    }
  }

  async function handleDelete(id) {
    if (!confirm("Delete this deadline?")) return;
    try {
      await axiosClient.delete("/api/deadlines/" + id);
      load();
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div>
      <h2>Deadlines</h2>

      <form onSubmit={handleCreate} className="card">
        <div className="form-row">
          <input placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
        </div>
        <div className="form-row">
          <input placeholder="Course" value={form.course} onChange={e => setForm({ ...form, course: e.target.value })} />
        </div>
        <div className="form-row">
          <input type="datetime-local" value={form.dueDate} onChange={e => setForm({ ...form, dueDate: e.target.value })} />
        </div>
        <div className="form-row">
          <textarea placeholder="Notes" rows="3" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
        </div>
        <div>
          <button type="submit">Add Deadline</button>
        </div>
      </form>

      <h3>All Deadlines</h3>
      <DeadlineList deadlines={deadlines} onDelete={handleDelete} />
    </div>
  );
}
