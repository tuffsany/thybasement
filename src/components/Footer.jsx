import { Link } from "react-router-dom";
import { site } from "../siteConfig";

export default function Footer() {
  return (
    <footer className="footer" style={{ backgroundImage: `var(--page-bg, url(${site.hero.image}))` }}>
      <nav className="footer-nav">
        {site.nav.map((item) => (
          <Link key={item.path} to={item.path} className="footer-link">
            {item.label}
          </Link>
        ))}
      </nav>
      <p className="footer-note">© {new Date().getFullYear()} All rights reserved.</p>
    </footer>
  );
}