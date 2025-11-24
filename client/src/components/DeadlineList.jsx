import React from "react";

export default function DeadlineList({ deadlines = [], onDelete = () => {} }) {
  if (!deadlines.length) return <div className="card">No deadlines.</div>;

  return (
    <div>
      {deadlines.map((d) => (
        <div key={d._id} className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <strong>{d.title}</strong> <span className="small-muted">({d.course})</span>
              <div className="small-muted">Due: {new Date(d.dueDate).toLocaleString()}</div>
              {d.notes && <div>{d.notes}</div>}
            </div>
            <div>
              <button className="secondary" onClick={() => onDelete(d._id)}>Delete</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
