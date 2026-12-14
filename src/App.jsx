import { Routes, Route } from "react-router";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import LanguagePage from "./pages/LanguagePage";
import CounterPage from "./pages/CounterPage";
import PassengerPage from "./pages/PassengerPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="languages" element={<LanguagePage />} />
        <Route path="counters" element={<CounterPage />} />
        <Route path="passengers" element={<PassengerPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
