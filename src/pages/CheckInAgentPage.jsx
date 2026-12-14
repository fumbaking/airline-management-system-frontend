import { useState, useEffect } from "react";
import { Link } from "react-router";
import { getAllAgents, createAgent, updateAgent, deleteAgent } from "../services/checkInAgentService";
import { readError } from "../api/api";

const empty = { firstName: "", lastName: "", staffNumber: "" };

export default function CheckInAgentPage() {
  const [agents, setAgents] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [msg, setMsg] = useState({ text: "", ok: true });
  const [loading, setLoading] = useState(false);

  const load = () => {
    setLoading(true);
    getAllAgents()
      .then((r) => setAgents(r.data))
      .catch((e) => setMsg({ text: readError(e), ok: false }))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const action = editId ? updateAgent(editId, form) : createAgent(form);
    action
      .then((r) => { setMsg({ text: r.data, ok: true }); setForm(empty); setEditId(null); load(); })
      .catch((e) => setMsg({ text: readError(e), ok: false }));
  };

  const handleEdit = (a) => {
    setEditId(a.id);
    setForm({ firstName: a.firstName, lastName: a.lastName, staffNumber: a.staffNumber });
    setMsg({ text: "", ok: true });
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this check-in agent?")) return;
    deleteAgent(id)
      .then((r) => { setMsg({ text: r.data, ok: true }); load(); })
      .catch((e) => setMsg({ text: readError(e), ok: false }));
  };

  return (
    <div>
      <h2>Check-in Agents</h2>
      {msg.text && <p className={msg.ok ? "msg-ok" : "msg-err"}>{msg.text}</p>}
      <form onSubmit={handleSubmit}>
        <input name="firstName" placeholder="First name" value={form.firstName} onChange={handleChange} required />
        <input name="lastName" placeholder="Last name" value={form.lastName} onChange={handleChange} required />
        <input name="staffNumber" placeholder="Staff number" value={form.staffNumber} onChange={handleChange} required />
        <button className="btn-primary" type="submit">{editId ? "Update" : "Save"}</button>
        {editId && <button className="btn-secondary" type="button" onClick={() => { setEditId(null); setForm(empty); }}>Cancel</button>}
      </form>
      {loading ? <p>Loading…</p> : (
        <table>
          <thead>
            <tr><th>ID</th><th>First name</th><th>Last name</th><th>Staff number</th><th>Counter</th><th>Languages</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {agents.map((a) => (
              <tr key={a.id}>
                <td>{a.id}</td>
                <td><Link to={"/check-in-agents/" + a.id}>{a.firstName}</Link></td>
                <td>{a.lastName}</td>
                <td>{a.staffNumber}</td>
                <td>{a.counter ? a.counter.counterNumber : "-"}</td>
                <td>{a.languages.map((l) => l.name).join(", ")}</td>
                <td>
                  <button className="btn-edit" onClick={() => handleEdit(a)}>Edit</button>{" "}
                  <button className="btn-delete" onClick={() => handleDelete(a.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
