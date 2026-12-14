import { useState, useEffect } from "react";
import { Link } from "react-router";
import { getAllPassengers, createPassenger, updatePassenger, deletePassenger, searchByLastName } from "../services/passengerService";
import { readError } from "../api/api";

const empty = { firstName: "", lastName: "", passportNumber: "", email: "", phone: "" };

export default function PassengerPage() {
  const [passengers, setPassengers] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [msg, setMsg] = useState({ text: "", ok: true });
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [notFound, setNotFound] = useState(false);

  const load = () => {
    setLoading(true);
    setNotFound(false);
    getAllPassengers()
      .then((r) => setPassengers(r.data))
      .catch((e) => setMsg({ text: readError(e), ok: false }))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const action = editId ? updatePassenger(editId, form) : createPassenger(form);
    action
      .then((r) => { setMsg({ text: r.data, ok: true }); setForm(empty); setEditId(null); load(); })
      .catch((e) => setMsg({ text: readError(e), ok: false }));
  };

  const handleEdit = (p) => {
    setEditId(p.id);
    setForm({ firstName: p.firstName, lastName: p.lastName, passportNumber: p.passportNumber, email: p.email, phone: p.phone });
    setMsg({ text: "", ok: true });
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this passenger?")) return;
    deletePassenger(id)
      .then((r) => { setMsg({ text: r.data, ok: true }); load(); })
      .catch((e) => setMsg({ text: readError(e), ok: false }));
  };

  const handleSearch = () => {
    if (!search.trim()) return;
    setLoading(true);
    setNotFound(false);
    searchByLastName(search)
      .then((r) => { setPassengers(r.data); setNotFound(r.data.length === 0); })
      .catch((e) => setMsg({ text: readError(e), ok: false }))
      .finally(() => setLoading(false));
  };

  const handleShowAll = () => { setSearch(""); load(); };

  return (
    <div>
      <h2>Passengers</h2>
      {msg.text && <p className={msg.ok ? "msg-ok" : "msg-err"}>{msg.text}</p>}
      <form onSubmit={handleSubmit}>
        <input name="firstName" placeholder="First name" value={form.firstName} onChange={handleChange} required />
        <input name="lastName" placeholder="Last name" value={form.lastName} onChange={handleChange} required />
        <input name="passportNumber" placeholder="Passport number" value={form.passportNumber} onChange={handleChange} required />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} required />
        <button className="btn-primary" type="submit">{editId ? "Update" : "Save"}</button>
        {editId && <button className="btn-secondary" type="button" onClick={() => { setEditId(null); setForm(empty); }}>Cancel</button>}
      </form>
      <div className="filter-bar">
        <input placeholder="Search by last name" value={search} onChange={(e) => setSearch(e.target.value)} />
        <button className="btn-primary" onClick={handleSearch}>Search</button>
        <button className="btn-secondary" onClick={handleShowAll}>Show all</button>
      </div>
      {loading ? <p>Loading…</p> : notFound ? <p className="msg-err">No passenger found</p> : (
        <table>
          <thead>
            <tr><th>First name</th><th>Last name</th><th>Passport</th><th>Email</th><th>Phone</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {passengers.map((p) => (
              <tr key={p.id}>
                <td>{p.firstName}</td>
                <td>{p.lastName}</td>
                <td>{p.passportNumber}</td>
                <td>{p.email}</td>
                <td>{p.phone}</td>
                <td>
                  <button className="btn-edit" onClick={() => handleEdit(p)}>Edit</button>{" "}
                  <button className="btn-delete" onClick={() => handleDelete(p.id)}>Delete</button>{" "}
                  <Link to={`/passengers/${p.passportNumber}/baggage-items`}>History</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
