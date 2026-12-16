import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import PlaceholderPage from "./pages/PlaceholderPage";
import { site } from "./siteConfig";

export default function App() {
  return (
    <BrowserRouter basename="/thybasement">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<Home />} />
          {Object.entries(site.pages).map(([slug, page]) => (
            <Route key={slug} path={`/${slug}`} element={<PlaceholderPage {...page} />} />
          ))}
          <Route path="*" element={<PlaceholderPage title="Page not found" text="Use the menu to find your way back." />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
