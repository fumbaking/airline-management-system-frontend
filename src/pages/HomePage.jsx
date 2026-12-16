import { useState, useEffect } from "react";
import { getAllPassengers } from "../services/passengerService";
import { getAllAgents } from "../services/checkInAgentService";
import { getFreeCounters } from "../services/counterService";
import { readError } from "../api/api";

export default function HomePage() {
  const [passengerCount, setPassengerCount] = useState(null);
  const [agentCount, setAgentCount] = useState(null);
  const [freeCounterCount, setFreeCounterCount] = useState(null);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    getAllPassengers()
      .then((r) => setPassengerCount(r.data.length))
      .catch((e) => setMsg(readError(e)));
    getAllAgents()
      .then((r) => setAgentCount(r.data.length))
      .catch((e) => setMsg(readError(e)));
    getFreeCounters()
      .then((r) => setFreeCounterCount(r.data.length))
      .catch((e) => setMsg(readError(e)));
  }, []);

  return (
    <div>
      <h2>Welcome to the Airline Management System</h2>
      <p>Manage flights, passengers, check-in agents, counters, and baggage items all in one place.</p>
      {msg && <p className="msg-err">{msg}</p>}
      <div style={{ marginTop: 20, display: "flex", gap: 16, flexWrap: "wrap" }}>
        <div className="stat-card">
          <span className="stat-number">{passengerCount ?? "…"}</span>
          <span className="stat-label">Passengers</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">{agentCount ?? "…"}</span>
          <span className="stat-label">Check-in agents</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">{freeCounterCount ?? "…"}</span>
          <span className="stat-label">Free counters</span>
        </div>
      </div>
    </div>
  );
}
