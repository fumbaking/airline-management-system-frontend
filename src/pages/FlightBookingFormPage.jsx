import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { getAllPassengers } from "../services/passengerService";
import { getAllAgents } from "../services/checkInAgentService";
import { createFlightBooking } from "../services/flightBookingService";
import { readError } from "../api/api";

const empty = { flightDate: "", flightNumber: "", seatClass: "", passengerId: "", agentId: "" };

export default function FlightBookingFormPage() {
  const [form, setForm] = useState(empty);
  const [passengers, setPassengers] = useState([]);
  const [agents, setAgents] = useState([]);
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    getAllPassengers().then((r) => { setPassengers(r.data); setForm((f) => ({ ...f, passengerId: r.data[0]?.id || "" })); });
    getAllAgents().then((r) => { setAgents(r.data); setForm((f) => ({ ...f, agentId: r.data[0]?.id || "" })); });
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const body = {
      flightDate: form.flightDate,
      flightNumber: form.flightNumber,
      seatClass: form.seatClass,
      passenger: { id: form.passengerId },
      agent: { id: form.agentId },
    };
    createFlightBooking(body)
      .then(() => navigate("/flight-bookings"))
      .catch((e) => setMsg(readError(e)));
  };

  return (
    <div>
      <h2>New Flight Booking</h2>
      {msg && <p className="msg-err">{msg}</p>}
      <form onSubmit={handleSubmit}>
        <select name="passengerId" value={form.passengerId} onChange={handleChange} required>
          {passengers.map((p) => <option key={p.id} value={p.id}>{p.firstName} {p.lastName}</option>)}
        </select>
        <select name="agentId" value={form.agentId} onChange={handleChange} required>
          {agents.map((a) => <option key={a.id} value={a.id}>{a.firstName} {a.lastName}</option>)}
        </select>
        <input name="flightDate" type="date" value={form.flightDate} onChange={handleChange} required />
        <input name="flightNumber" placeholder="Flight number" value={form.flightNumber} onChange={handleChange} required />
        <input name="seatClass" placeholder="Seat class" value={form.seatClass} onChange={handleChange} required />
        <button className="btn-primary" type="submit">Save</button>
      </form>
    </div>
  );
}
