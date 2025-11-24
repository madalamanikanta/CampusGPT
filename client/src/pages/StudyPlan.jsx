import React, { useState } from "react";
import axiosClient from "../api/axiosClient";
import StudyPlanView from "../components/StudyPlanView";

export default function StudyPlan() {
  const [form, setForm] = useState({ examName: "", examDate: "", topicsText: "" });
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleCreate(e) {
    e.preventDefault();
    if (!form.examName || !form.examDate || !form.topicsText) return alert("Fill all fields");
    const topics = form.topicsText.split("\n").map(s => s.trim()).filter(Boolean);
    setLoading(true);
    try {
      const res = await axiosClient.post("/api/plan", { examName: form.examName, examDate: form.examDate, topics });
      setPlan(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to create plan");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h2>Generate Study Plan</h2>
      <form onSubmit={handleCreate} className="card">
        <div className="form-row">
          <input placeholder="Exam name" value={form.examName} onChange={e => setForm({ ...form, examName: e.target.value })} />
        </div>
        <div className="form-row">
          <input type="date" value={form.examDate} onChange={e => setForm({ ...form, examDate: e.target.value })} />
        </div>
        <div className="form-row">
          <textarea placeholder="Topics (one per line)" rows="6" value={form.topicsText} onChange={e => setForm({ ...form, topicsText: e.target.value })} />
        </div>
        <div>
          <button>{loading ? "Generating..." : "Create Plan"}</button>
        </div>
      </form>

      <div style={{ marginTop: 16 }}>
        <h3>Plan</h3>
        <StudyPlanView plan={plan} />
      </div>
    </div>
  );
}
