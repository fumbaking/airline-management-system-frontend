import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { getByPassportNumber, deleteBaggageItem } from "../services/baggageItemService";
import { readError } from "../api/api";

export default function PassengerHistoryPage() {
  const { passportNumber } = useParams();
  const [items, setItems] = useState([]);
  const [msg, setMsg] = useState({ text: "", ok: true });
  const [loading, setLoading] = useState(false);

  const load = () => {
    setLoading(true);
    getByPassportNumber(passportNumber)
      .then((r) => setItems(r.data))
      .catch((e) => setMsg({ text: readError(e), ok: false }))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [passportNumber]);

  const handleDelete = (id) => {
    if (!window.confirm("Delete this baggage item?")) return;
    deleteBaggageItem(id)
      .then((r) => { setMsg({ text: r.data, ok: true }); load(); })
      .catch((e) => setMsg({ text: readError(e), ok: false }));
  };

  return (
    <div>
      <Link to="/passengers">← Back to passengers</Link>
      <h2>Baggage History — {passportNumber}</h2>
      {msg.text && <p className={msg.ok ? "msg-ok" : "msg-err"}>{msg.text}</p>}
      {loading ? <p>Loading…</p> : items.length === 0 ? <p>No baggage item yet.</p> : (
        <table>
          <thead>
            <tr><th>Checked date</th><th>Baggage type</th><th>Description</th><th>Weight (kg)</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.checkedDate}</td>
                <td>{item.baggageType}</td>
                <td>{item.description}</td>
                <td>{item.weightKg}</td>
                <td><button className="btn-delete" onClick={() => handleDelete(item.id)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
