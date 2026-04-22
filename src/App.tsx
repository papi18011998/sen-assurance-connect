import { Routes, Route } from "react-router-dom";
import APropos from "./routes/a-propos";
import HomePage from "./routes";
import NewsPage from "./routes/actualites";
import ContactPage from "./routes/contact";
import BecomeMemberPage from "./routes/devenir-membre";
import EventsPage from "./routes/evenements";
import MembersPage from "./routes/membres";
import PartnersPage from "./routes/partenaires";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/a-propos" element={<APropos />} />
      <Route path="/actualites" element={<NewsPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/devenir-membre" element={<BecomeMemberPage />} />
      <Route path="/evenements" element={<EventsPage />} />
      <Route path="/membres" element={<MembersPage />} />
      <Route path="/partenaires" element={<PartnersPage />} />
      <Route path="*" element={<HomePage />} />
    </Routes>
  );
}