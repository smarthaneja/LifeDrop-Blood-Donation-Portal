import { useState } from "react";
import Button from "../components/Button.jsx";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault(); // nothing is sent to any server
    if (!formData.name.trim() || !/\S+@\S+\.\S+/.test(formData.email) || !formData.subject.trim() || !formData.message.trim()) {
      setError("Please fill in all fields with a valid email."); setSent(false); return;
    }
    setError(""); setSent(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section className="page container">
      <div className="page-head"><h1>Contact Us</h1><p>We're here to help, any time.</p></div>
      <div className="split">
        <div className="card info-card">
          <h3>🚑 Emergency Support</h3><p className="muted">Available 24/7 (demo)</p>
          <h3>✉️ Email</h3><p className="muted">support@lifedrop.example</p>
          <h3>📞 Phone</h3><p className="muted">+91 00000 00000 (fictional)</p>
          <h3>📍 Location</h3><p className="muted">Hansi, Haryana, India</p>
        </div>
        <form className="card form-card" onSubmit={handleSubmit} noValidate>
          {["name", "email", "subject"].map((f) => (
            <div className="field" key={f}><label htmlFor={f}>{f[0].toUpperCase() + f.slice(1)}</label>
              <input id={f} name={f} type={f === "email" ? "email" : "text"} value={formData[f]} onChange={handleChange} /></div>
          ))}
          <div className="field"><label htmlFor="message">Message</label><textarea id="message" name="message" rows="5" value={formData.message} onChange={handleChange}></textarea></div>
          {error && <p className="error" role="alert">{error}</p>}
          {sent && <p className="success" role="status">Thank you! Your message has been recorded for this frontend demonstration.</p>}
          <Button type="submit">Send Message</Button>
        </form>
      </div>
    </section>
  );
}
