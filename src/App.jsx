import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import HashScroll from "./components/HashScroll.jsx";
import HomePage from "./pages/HomePage.jsx";
import ServicesPage from "./pages/ServicesPage.jsx";
import ServiceDetailPage from "./pages/ServiceDetailPage.jsx";
import WorkPage from "./pages/WorkPage.jsx";
import ReelsPage from "./pages/ReelsPage.jsx";

const basename = (import.meta.env.BASE_URL || "/").replace(/\/$/, "");

export default function App() {
  return (
    <BrowserRouter basename={basename || undefined}>
      <HashScroll />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:id" element={<ServiceDetailPage />} />
        <Route path="/clients" element={<WorkPage />} />
        <Route path="/work" element={<Navigate to="/clients" replace />} />
        <Route path="/reels" element={<ReelsPage />} />
        <Route path="/reels/" element={<ReelsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
