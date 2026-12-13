import { NavLink, Outlet } from "react-router";

export default function Layout() {
  return (
    <div>
      <header className="header">
        <h1>Airline Management System</h1>
        <nav className="nav">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/passengers">Passengers</NavLink>
          <NavLink to="/check-in-agents">Check-in agents</NavLink>
          <NavLink to="/languages">Languages</NavLink>
          <NavLink to="/counters">Counters</NavLink>
          <NavLink to="/flight-bookings">Flight bookings</NavLink>
        </nav>
      </header>
      <main className="main">
        <Outlet />
      </main>
    </div>
  );
}
