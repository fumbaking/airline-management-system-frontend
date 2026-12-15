import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { getFlightBookingById } from "../services/flightBookingService";
import { saveBaggageItem } from "../services/baggageItemService";
import { readError } from "../api/api";

const empty = { baggageType: "", description: "", weightKg: "" };

export default function FlightBookingDetailPage() {
  const { id } = useParams();
  const [booking, setBooking] = useState(null);
  const [form, setForm] = useState(empty);
  const [msg, setMsg] = useState({ text: "", ok: true });
  const [error, setError] = useState("");

  useEffect(() => {
    getFlightBookingById(id)
      .then((r) => setBooking(r.data))
      .catch((e) => setError(readError(e)));
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { ...form, weightKg: Number(form.weightKg) };
    saveBaggageItem(id, data)
      .then((r) => { setMsg({ text: r.data, ok: true }); setForm(empty); })
      .catch((e) => setMsg({ text: readError(e), ok: false }));
  };

  if (error) return <p className="msg-err">{error}</p>;
  if (!booking) return <p>Loading…</p>;

  return (
    <div>
      <Link to="/flight-bookings">← Back to flight bookings</Link>
      <h2>Flight Booking Detail</h2>

      <table style={{ marginBottom: 16 }}>
        <tbody>
          <tr><th>Flight date</th><td>{booking.flightDate}</td></tr>
          <tr><th>Flight number</th><td>{booking.flightNumber}</td></tr>
          <tr><th>Seat class</th><td>{booking.seatClass}</td></tr>
          <tr><th>Passenger</th><td>{booking.passenger.firstName} {booking.passenger.lastName}</td></tr>
          <tr><th>Agent</th><td>{booking.agent.firstName} {booking.agent.lastName}</td></tr>
          <tr><th>Status</th><td><span className={"status-" + booking.status}>{booking.status}</span></td></tr>
        </tbody>
      </table>

      <Link to={"/passengers/" + booking.passenger.passportNumber + "/baggage-items"}>
        See all baggage items of this passenger
      </Link>

      <h3 style={{ marginTop: 20 }}>Baggage Items</h3>
      {msg.text && <p className={msg.ok ? "msg-ok" : "msg-err"}>{msg.text}</p>}

      {booking.status === "CHECKED_IN" ? (
        <form onSubmit={handleSubmit}>
          <input name="baggageType" placeholder="Baggage type" value={form.baggageType} onChange={handleChange} required />
          <input name="description" placeholder="Description" value={form.description} onChange={handleChange} required />
          <input name="weightKg" type="number" placeholder="Weight (kg)" value={form.weightKg} onChange={handleChange} required />
          <button className="btn-primary" type="submit">Save baggage item</button>
        </form>
      ) : (
        <p>Baggage items are only for CHECKED_IN flight bookings.</p>
      )}
    </div>
  );
}
