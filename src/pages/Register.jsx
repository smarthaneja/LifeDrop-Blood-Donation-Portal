import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button.jsx";
import EligibilityCard from "../components/EligibilityCard.jsx";
import { bloodGroups } from "../data/mockData.js";
import { useApp } from "../context/AppContext.jsx";

const empty = { name: "", dob: "", age: "", gender: "", phone: "", email: "", bloodGroup: "", weight: "", city: "", location: "", address: "" };
const required = ["name", "dob", "age", "gender", "phone", "email", "bloodGroup", "weight", "city"];

export default function Register() {
  const { login: onLogin } = useApp(); // useContext
  const [formData, setFormData] = useState(empty);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    required.forEach((f) => { if (!String(formData[f]).trim()) newErrors[f] = "This field is required."; });
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Enter a valid email.";
    if (formData.phone && !/^\d{10}$/.test(formData.phone)) newErrors.phone = "Enter a 10-digit phone number.";
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
    // Demo only: saving donor info in localStorage because there is no backend.
    localStorage.setItem("donor", JSON.stringify(formData));
    onLogin();
    setSuccess(true);
    setTimeout(() => navigate("/dashboard"), 1800);
  };

  // Helper that renders one labelled input so the form code stays short.
  const field = (name, label, type = "text", extra = {}) => (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} type={type} value={formData[name]} onChange={handleChange} aria-invalid={!!errors[name]} {...extra} />
      {errors[name] && <span className="error">{errors[name]}</span>}
    </div>
  );

  return (
    <section className="page container">
      <div className="page-head"><h1>Become a Donor</h1><p>Turn a few minutes into someone's second chance.</p></div>
      <div className="split">
        <form className="card form-card" onSubmit={handleSubmit} noValidate>
          <fieldset><legend>Personal Information</legend>
            <div className="form-grid">
              {field("name", "Full Name")}{field("dob", "Date of Birth", "date")}
              {field("age", "Age", "number", { min: 1 })}
              <div className="field"><label htmlFor="gender">Gender</label>
                <select id="gender" name="gender" value={formData.gender} onChange={handleChange}>
                  <option value="">Select</option><option>Female</option><option>Male</option><option>Other</option></select>
                {errors.gender && <span className="error">{errors.gender}</span>}</div>
              {field("phone", "Phone", "tel")}{field("email", "Email", "email")}
            </div>
          </fieldset>
          <fieldset><legend>Blood Information</legend>
            <div className="field"><label htmlFor="bloodGroup">Blood Group</label>
              <select id="bloodGroup" name="bloodGroup" value={formData.bloodGroup} onChange={handleChange}>
                <option value="">Select</option>{bloodGroups.map((g) => <option key={g}>{g}</option>)}</select>
              {errors.bloodGroup && <span className="error">{errors.bloodGroup}</span>}</div>
          </fieldset>
          <fieldset><legend>Donor Information</legend>
            <div className="form-grid">
              {field("weight", "Weight (kg)", "number", { min: 1 })}{field("city", "City")}
              {field("location", "Preferred Donation Location")}{field("address", "Address (optional)")}
            </div>
          </fieldset>
          {success && <p className="success" role="status">Thank you! Your demo donor profile was saved. Redirecting to your dashboard…</p>}
          <Button type="submit">Register as Donor</Button>
        </form>
        <EligibilityCard />
      </div>
    </section>
  );
}
