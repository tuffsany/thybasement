import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { site } from "../siteConfig";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header header-overlay">
      <Link to="/home" aria-label="Home">
        <img src={site.logo} alt="" className="logo" />
      </Link>

      <button type="button" className="menu-button" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? "Close" : "Menu"}
      </button>
      <nav className={`nav ${open ? "nav-open" : ""}`}>
        {site.nav.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end
            className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`}
            onClick={() => setOpen(false)}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}