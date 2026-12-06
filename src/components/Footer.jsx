import { Link } from "react-router-dom";
import Logo from "./Logo.jsx";
import { DISCLAIMER } from "../data/mockData.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div><Logo /><p>Connecting donors, patients, hospitals and blood banks in one place.</p>
          <p className="social" aria-hidden="true">📘 🐦 📸 ▶️</p></div>
        <div><h4>Quick Links</h4><Link to="/">Home</Link><Link to="/find-blood">Find Blood</Link><Link to="/register">Donate</Link><Link to="/dashboard">Dashboard</Link><Link to="/contact">Contact</Link></div>
        <div><h4>Support</h4><Link to="/contact">Emergency Support</Link><Link to="/contact">Help Center</Link><Link to="/contact">Contact Us</Link></div>
      </div>
      <div className="container footer-bottom">
        <p>© 2026 LifeDrop. Frontend demonstration project.</p>
        <p className="small">{DISCLAIMER}</p>
      </div>
    </footer>
  );
}
