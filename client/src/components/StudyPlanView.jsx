import React from "react";

/*
 Displays plan.plan array: {date, tasks[]}
*/
export default function StudyPlanView({ plan }) {
  if (!plan || !plan.plan || plan.plan.length === 0) return <div className="card">No study plan yet.</div>;

  return (
    <div>
      <div className="card"><strong>{plan.examName}</strong> — Exam Date: {new Date(plan.examDate).toDateString()}</div>
      {plan.plan.map((day) => (
        <div className="card" key={day.date}>
          <div><strong>{new Date(day.date).toDateString()}</strong></div>
          <ul>
            {day.tasks.map((t, i) => <li key={i}>{t}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}
