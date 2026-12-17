import { useState, useEffect } from "react";
import { Link } from "react-router";
import { getAllFlightBookings, getByStatus, changeStatus, deleteFlightBooking, getBetweenDates } from "../services/flightBookingService";
import { readError } from "../api/api";

export default function FlightBookingPage() {
  const [bookings, setBookings] = useState([]);
  const [status, setStatus] = useState("All");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [msg, setMsg] = useState({ text: "", ok: true });
  const [loading, setLoading] = useState(false);

  const load = (s = status) => {
    setLoading(true);
    const req = s === "All" ? getAllFlightBookings() : getByStatus(s);
    req
      .then((r) => setBookings(r.data))
      .catch((e) => setMsg({ text: readError(e), ok: false }))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [status]);

  const handleDateFilter = () => {
    if (!from || !to) return;
    setLoading(true);
    getBetweenDates(from, to)
      .then((r) => setBookings(r.data))
      .catch((e) => setMsg({ text: readError(e), ok: false }))
      .finally(() => setLoading(false));
  };

  const handleStatus = (id, newStatus) => {
    changeStatus(id, newStatus)
      .then((r) => { setMsg({ text: r.data, ok: true }); load(); })
      .catch((e) => setMsg({ text: readError(e), ok: false }));
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this flight booking?")) return;
    deleteFlightBooking(id)
      .then((r) => { setMsg({ text: r.data, ok: true }); load(); })
      .catch((e) => setMsg({ text: readError(e), ok: false }));
  };

  return (
    <div>
      <h2>Flight Bookings</h2>
      {msg.text && <p className={msg.ok ? "msg-ok" : "msg-err"}>{msg.text}</p>}
      <div className="filter-bar">
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="All">All</option>
          <option value="BOOKED">BOOKED</option>
          <option value="PAID">PAID</option>
          <option value="CHECKED_IN">CHECKED_IN</option>
          <option value="CANCELLED">CANCELLED</option>
        </select>
        <Link to="/flight-bookings/new" className="btn-primary" style={{ padding: "7px 14px", borderRadius: 4, textDecoration: "none" }}>+ New flight booking</Link>
      </div>
      <div className="filter-bar" style={{ marginBottom: 12 }}>
        <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
        <input type="date" value={to} onChange={(e) => setTo(e.target.value)} />
        <button className="btn-primary" onClick={handleDateFilter}>Show</button>
        <button className="btn-secondary" onClick={() => { setFrom(""); setTo(""); load(); }}>Clear</button>
      </div>
      {loading ? <p>Loading…</p> : (
        <table>
          <thead>
            <tr><th>Flight date</th><th>Passenger</th><th>Agent</th><th>Flight number</th><th>Seat class</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b.id}>
                <td><Link to={"/flight-bookings/" + b.id}>{b.flightDate}</Link></td>
                <td>{b.passenger.firstName} {b.passenger.lastName}</td>
                <td>{b.agent.firstName} {b.agent.lastName}</td>
                <td>{b.flightNumber}</td>
                <td>{b.seatClass}</td>
                <td><span className={"status-" + b.status}>{b.status}</span></td>
                <td>
                  {b.status === "BOOKED" && <>
                    <button className="btn-primary" onClick={() => handleStatus(b.id, "PAID")}>PAID</button>{" "}
                    <button className="btn-delete" onClick={() => handleStatus(b.id, "CANCELLED")}>CANCELLED</button>{" "}
                  </>}
                  {b.status === "PAID" && <>
                    <button className="btn-success" onClick={() => handleStatus(b.id, "CHECKED_IN")}>CHECKED_IN</button>{" "}
                    <button className="btn-delete" onClick={() => handleStatus(b.id, "CANCELLED")}>CANCELLED</button>{" "}
                  </>}
                  <button className="btn-delete" onClick={() => handleDelete(b.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
