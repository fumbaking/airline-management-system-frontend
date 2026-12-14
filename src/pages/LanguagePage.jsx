import { useState, useEffect } from "react";
import { getAllLanguages, createLanguage, updateLanguage, deleteLanguage } from "../services/languageService";
import { readError } from "../api/api";

export default function LanguagePage() {
  const [languages, setLanguages] = useState([]);
  const [form, setForm] = useState({ name: "" });
  const [editId, setEditId] = useState(null);
  const [msg, setMsg] = useState({ text: "", ok: true });
  const [loading, setLoading] = useState(false);

  const load = () => {
    setLoading(true);
    getAllLanguages()
      .then((r) => setLanguages(r.data))
      .catch((e) => setMsg({ text: readError(e), ok: false }))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const action = editId ? updateLanguage(editId, form) : createLanguage(form);
    action
      .then((r) => { setMsg({ text: r.data, ok: true }); setForm({ name: "" }); setEditId(null); load(); })
      .catch((e) => setMsg({ text: readError(e), ok: false }));
  };

  const handleEdit = (lang) => { setEditId(lang.id); setForm({ name: lang.name }); setMsg({ text: "", ok: true }); };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this language?")) return;
    deleteLanguage(id)
      .then((r) => { setMsg({ text: r.data, ok: true }); load(); })
      .catch((e) => setMsg({ text: readError(e), ok: false }));
  };

  return (
    <div>
      <h2>Languages</h2>
      {msg.text && <p className={msg.ok ? "msg-ok" : "msg-err"}>{msg.text}</p>}
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Language name"
          value={form.name}
          onChange={(e) => setForm({ name: e.target.value })}
          required
        />
        <button className="btn-primary" type="submit">{editId ? "Update" : "Save"}</button>
        {editId && <button className="btn-secondary" type="button" onClick={() => { setEditId(null); setForm({ name: "" }); }}>Cancel</button>}
      </form>
      {loading ? <p>Loading…</p> : (
        <table>
          <thead><tr><th>ID</th><th>Name</th><th>Actions</th></tr></thead>
          <tbody>
            {languages.map((l) => (
              <tr key={l.id}>
                <td>{l.id}</td>
                <td>{l.name}</td>
                <td>
                  <button className="btn-edit" onClick={() => handleEdit(l)}>Edit</button>{" "}
                  <button className="btn-delete" onClick={() => handleDelete(l.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
