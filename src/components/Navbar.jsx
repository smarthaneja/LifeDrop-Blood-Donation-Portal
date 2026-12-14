import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import Logo from "./Logo.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import { useApp } from "../context/AppContext.jsx";

const links = [
  { to: "/", label: "Home" }, { to: "/find-blood", label: "Find Blood" },
  { to: "/request-blood", label: "Request Blood" }, { to: "/register", label: "Donate" }, { to: "/dashboard", label: "Dashboard" }, { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const { loggedIn, logout } = useApp(); // useContext
  // useState: controls whether the mobile drawer is open.
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="header">
      <nav className="nav container" aria-label="Main navigation">
        <Logo />
        <ul className={`nav-links ${open ? "open" : ""}`}>
          {links.map((l) => (
            <li key={l.to}>
              {/* NavLink adds the "active" class automatically for the current page */}
              <NavLink to={l.to} end={l.to === "/"} onClick={close}>{l.label}</NavLink>
            </li>
          ))}
          <li className="nav-auth">
            {loggedIn
              ? <button className="btn btn-outline" onClick={() => { close(); logout(); }}>Logout</button>
              : <Link className="btn btn-primary" to="/login" onClick={close}>Login</Link>}
          </li>
        </ul>
        <div className="nav-actions">
          <ThemeToggle />
          <button className="icon-btn hamburger" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? "✕" : "☰"}</button>
        </div>
      </nav>
    </header>
  );
}
