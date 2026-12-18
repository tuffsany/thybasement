import { HashRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Account from "./pages/Account";
import AdminEditor from "./pages/AdminEditor";
import ArtistPage from "./pages/ArtistPage";
import About from "./pages/About";
import PlaceholderPage from "./pages/PlaceholderPage";
import { site } from "./siteConfig";

export default function App() {
  return (
    <HashRouter>
      <Header />
      <main>
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/artists/:slug" element={<ArtistPage />} />
          <Route path="/account" element={<Account />} />
          <Route path="/admin" element={<AdminEditor />} />
          {Object.entries(site.pages)
            .filter(([slug]) => slug !== "account" && slug !== "about")
            .map(([slug, page]) => (
              <Route key={slug} path={`/${slug}`} element={<PlaceholderPage {...page} />} />
            ))}
          <Route path="*" element={<PlaceholderPage title="Page not found" text="Use the menu to find your way back." />} />
        </Routes>
      </main>
      <Footer />
    </HashRouter>
  );
}