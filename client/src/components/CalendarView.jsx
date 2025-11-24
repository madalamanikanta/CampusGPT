import React from "react";

/*
 Simple calendar-like list view grouped by date.
 Not a full calendar library — good for hackathon MVP.
*/
export default function CalendarView({ events = [] }) {
  // group by date string
  const groups = events.reduce((acc, e) => {
    const d = e.startTime ? new Date(e.startTime).toDateString() : "No date";
    acc[d] = acc[d] || [];
    acc[d].push(e);
    return acc;
  }, {});

  return (
    <div>
      {Object.keys(groups).length === 0 && <div className="card">No events found.</div>}
      {Object.entries(groups).map(([date, evs]) => (
        <div key={date} className="card">
          <strong>{date}</strong>
          <div className="small-muted">{evs.length} event(s)</div>
          <ul>
            {evs.map((ev) => (
              <li key={ev._id || ev.title + ev.startTime}>
                <strong>{ev.title}</strong>
                {" — "}
                {ev.startTime ? new Date(ev.startTime).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : ""}
                {ev.location ? ` @ ${ev.location}` : ""}
                <div className="small-muted">{ev.type}</div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
