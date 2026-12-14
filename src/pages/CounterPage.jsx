import { useState, useEffect } from "react";
import { getAllCounters, getFreeCounters, createCounter, updateCounter, deleteCounter } from "../services/counterService";
import { readError } from "../api/api";

export default function CounterPage() {
  const [counters, setCounters] = useState([]);
  const [form, setForm] = useState({ counterNumber: "", name: "" });
  const [editId, setEditId] = useState(null);
  const [msg, setMsg] = useState({ text: "", ok: true });
  const [loading, setLoading] = useState(false);
  const [showFree, setShowFree] = useState(false);

  const load = (free = showFree) => {
    setLoading(true);
    const req = free ? getFreeCounters() : getAllCounters();
    req
      .then((r) => setCounters(r.data))
      .catch((e) => setMsg({ text: readError(e), ok: false }))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { ...form, counterNumber: Number(form.counterNumber) };
    const action = editId ? updateCounter(editId, data) : createCounter(data);
    action
      .then((r) => { setMsg({ text: r.data, ok: true }); setForm({ counterNumber: "", name: "" }); setEditId(null); load(); })
      .catch((e) => setMsg({ text: readError(e), ok: false }));
  };

  const handleEdit = (c) => { setEditId(c.id); setForm({ counterNumber: c.counterNumber, name: c.name }); setMsg({ text: "", ok: true }); };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this counter?")) return;
    deleteCounter(id)
      .then((r) => { setMsg({ text: r.data, ok: true }); load(); })
      .catch((e) => setMsg({ text: readError(e), ok: false }));
  };

  const switchFilter = (free) => { setShowFree(free); load(free); };

  return (
    <div>
      <h2>Counters</h2>
      {msg.text && <p className={msg.ok ? "msg-ok" : "msg-err"}>{msg.text}</p>}
      <form onSubmit={handleSubmit}>
        <input
          name="counterNumber"
          type="number"
          placeholder="Counter number"
          value={form.counterNumber}
          onChange={(e) => setForm({ ...form, counterNumber: e.target.value })}
          required
        />
        <input
          name="name"
          placeholder="Counter name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <button className="btn-primary" type="submit">{editId ? "Update" : "Save"}</button>
        {editId && <button className="btn-secondary" type="button" onClick={() => { setEditId(null); setForm({ counterNumber: "", name: "" }); }}>Cancel</button>}
      </form>
      <div className="filter-bar">
        <button className={!showFree ? "btn-primary" : "btn-secondary"} onClick={() => switchFilter(false)}>All counters</button>
        <button className={showFree ? "btn-primary" : "btn-secondary"} onClick={() => switchFilter(true)}>Free counters</button>
      </div>
      {loading ? <p>Loading…</p> : (
        <table>
          <thead><tr><th>Number</th><th>Name</th><th>Actions</th></tr></thead>
          <tbody>
            {counters.map((c) => (
              <tr key={c.id}>
                <td>{c.counterNumber}</td>
                <td>{c.name}</td>
                <td>
                  <button className="btn-edit" onClick={() => handleEdit(c)}>Edit</button>{" "}
                  <button className="btn-delete" onClick={() => handleDelete(c.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
