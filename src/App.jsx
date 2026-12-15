import { Routes, Route } from "react-router";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import LanguagePage from "./pages/LanguagePage";
import CounterPage from "./pages/CounterPage";
import PassengerPage from "./pages/PassengerPage";
import CheckInAgentPage from "./pages/CheckInAgentPage";
import CheckInAgentDetailPage from "./pages/CheckInAgentDetailPage";
import FlightBookingPage from "./pages/FlightBookingPage";
import FlightBookingFormPage from "./pages/FlightBookingFormPage";
import FlightBookingDetailPage from "./pages/FlightBookingDetailPage";
import PassengerHistoryPage from "./pages/PassengerHistoryPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="languages" element={<LanguagePage />} />
        <Route path="counters" element={<CounterPage />} />
        <Route path="passengers" element={<PassengerPage />} />
        <Route path="passengers/:passportNumber/baggage-items" element={<PassengerHistoryPage />} />
        <Route path="check-in-agents" element={<CheckInAgentPage />} />
        <Route path="check-in-agents/:id" element={<CheckInAgentDetailPage />} />
        <Route path="flight-bookings" element={<FlightBookingPage />} />
        <Route path="flight-bookings/new" element={<FlightBookingFormPage />} />
        <Route path="flight-bookings/:id" element={<FlightBookingDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
