import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { getAgentById, addLanguageToAgent, changeAgentCounter } from "../services/checkInAgentService";
import { getAllLanguages } from "../services/languageService";
import { getFreeCounters } from "../services/counterService";
import { readError } from "../api/api";
import api from "../api/api";

export default function CheckInAgentDetailPage() {
  const { id } = useParams();
  const [agent, setAgent] = useState(null);
  const [passengers, setPassengers] = useState([]);
  const [languages, setLanguages] = useState([]);
  const [freeCounters, setFreeCounters] = useState([]);
  const [chosenLang, setChosenLang] = useState("");
  const [chosenCounter, setChosenCounter] = useState("");
  const [msg, setMsg] = useState({ text: "", ok: true });
  const [error, setError] = useState("");

  const loadAgent = () => {
    getAgentById(id)
      .then((r) => setAgent(r.data))
      .catch((e) => setError(readError(e)));
  };

  const loadPassengers = () => {
    api.get(`/passengers/of-check-in-agent/${id}`)
      .then((r) => setPassengers(r.data))
      .catch(() => setPassengers([]));
  };

  useEffect(() => {
    loadAgent();
    loadPassengers();
    getAllLanguages().then((r) => { setLanguages(r.data); setChosenLang(r.data[0]?.id || ""); });
    getFreeCounters().then((r) => { setFreeCounters(r.data); setChosenCounter(r.data[0]?.counterNumber || ""); });
  }, [id]);

  const handleAddLanguage = () => {
    if (!chosenLang) return;
    addLanguageToAgent(id, chosenLang)
      .then((r) => { setMsg({ text: r.data, ok: true }); loadAgent(); })
      .catch((e) => setMsg({ text: readError(e), ok: false }));
  };

  const handleChangeCounter = () => {
    if (!chosenCounter) return;
    changeAgentCounter(id, chosenCounter)
      .then((r) => { setMsg({ text: r.data, ok: true }); loadAgent(); getFreeCounters().then((r) => { setFreeCounters(r.data); setChosenCounter(r.data[0]?.counterNumber || ""); }); })
      .catch((e) => setMsg({ text: readError(e), ok: false }));
  };

  if (error) return <p className="msg-err">{error}</p>;
  if (!agent) return <p>Loading…</p>;

  return (
    <div>
      <Link to="/check-in-agents">← Back to check-in agents</Link>
      <h2>{agent.firstName} {agent.lastName}</h2>
      {msg.text && <p className={msg.ok ? "msg-ok" : "msg-err"}>{msg.text}</p>}

      <table style={{ marginBottom: 16 }}>
        <tbody>
          <tr><th>Staff number</th><td>{agent.staffNumber}</td></tr>
          <tr><th>Counter</th><td>{agent.counter ? agent.counter.counterNumber + " – " + agent.counter.name : "None"}</td></tr>
          <tr><th>Languages</th><td>{agent.languages.length > 0 ? agent.languages.map((l) => l.name).join(", ") : "None"}</td></tr>
        </tbody>
      </table>

      <div className="filter-bar" style={{ marginBottom: 16 }}>
        <select value={chosenLang} onChange={(e) => setChosenLang(e.target.value)}>
          {languages.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
        </select>
        <button className="btn-primary" onClick={handleAddLanguage}>Add language</button>
      </div>

      <div className="filter-bar" style={{ marginBottom: 24 }}>
        <select value={chosenCounter} onChange={(e) => setChosenCounter(e.target.value)}>
          {freeCounters.length === 0
            ? <option value="">No free counters</option>
            : freeCounters.map((c) => <option key={c.id} value={c.counterNumber}>Counter {c.counterNumber} – {c.name}</option>)
          }
        </select>
        <button className="btn-primary" onClick={handleChangeCounter} disabled={freeCounters.length === 0}>Change counter</button>
      </div>

      <h3>Passengers of this check-in agent</h3>
      {passengers.length === 0 ? <p>No passengers assigned.</p> : (
        <table>
          <thead><tr><th>First name</th><th>Last name</th><th>Passport</th><th>Email</th><th>Phone</th></tr></thead>
          <tbody>
            {passengers.map((p) => (
              <tr key={p.id}>
                <td>{p.firstName}</td>
                <td>{p.lastName}</td>
                <td>{p.passportNumber}</td>
                <td>{p.email}</td>
                <td>{p.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
