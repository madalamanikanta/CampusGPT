import React, { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";
import CalendarView from "../components/CalendarView";
import DeadlineList from "../components/DeadlineList";
import StudyPlanView from "../components/StudyPlanView";

export default function Dashboard() {
  const [events, setEvents] = useState([]);
  const [deadlines, setDeadlines] = useState([]);
  const [plan, setPlan] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        const [evRes, dRes, pRes] = await Promise.all([
          axiosClient.get("/api/events?from=" + new Date().toISOString()),
          axiosClient.get("/api/deadlines"),
          axiosClient.get("/api/plan/latest")
        ]);
        setEvents(evRes.data || []);
        setDeadlines(dRes.data || []);
        setPlan(pRes.data || null);
      } catch (err) {
        console.error(err);
      }
    }
    load();
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>

      <section>
        <h3>Upcoming Events</h3>
        <CalendarView events={events} />
      </section>

      <section>
        <h3>Upcoming Deadlines</h3>
        <DeadlineList deadlines={deadlines} />
      </section>

      <section>
        <h3>Latest Study Plan</h3>
        <StudyPlanView plan={plan} />
      </section>
    </div>
  );
}
