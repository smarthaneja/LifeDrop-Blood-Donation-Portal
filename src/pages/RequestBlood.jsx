import { useState } from "react";
import Button from "../components/Button.jsx";
import { bloodGroups } from "../data/mockData.js";
import { createBloodRequest } from "../services/api.js";

const empty = { patientName: "", bloodGroup: "", units: "1", urgency: "ACTIVE", hospital: "", city: "", phone: "" };

export default function RequestBlood() {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.patientName.trim() || !form.bloodGroup || !form.hospital.trim() || !form.city.trim()) {
      setError("Please fill in patient name, blood group, hospital and city."); return;
    }
    if (!(Number(form.units) >= 1)) { setError("Units must be at least 1."); return; }
    if (!/^[0-9+\s-]{10,15}$/.test(form.phone.trim())) { setError("Enter a valid contact number."); return; }
    setError(""); setSubmitting(true);
    createBloodRequest(form)
      .then(() => { setDone(true); setForm(empty); })
      .catch(() => setError("Could not save the request. Please try again."))
      .finally(() => setSubmitting(false));
  };

  return (
    <section className="page container">
      <div className="page-head"><h1>Request Blood</h1><p>Post a request so donors can find it on the Find Blood page.</p></div>
      <form className="card form-card" onSubmit={handleSubmit} noValidate>
        <div className="field"><label htmlFor="patientName">Patient Name</label>
          <input id="patientName" name="patientName" value={form.patientName} onChange={handleChange} /></div>
        <div className="field"><label htmlFor="bloodGroup">Blood Group</label>
          <select id="bloodGroup" name="bloodGroup" value={form.bloodGroup} onChange={handleChange}>
            <option value="">Select</option>{bloodGroups.map((g) => <option key={g}>{g}</option>)}</select></div>
        <div className="field"><label htmlFor="units">Units Required</label>
          <input id="units" name="units" type="number" min="1" value={form.units} onChange={handleChange} /></div>
        <div className="field"><label htmlFor="urgency">Urgency</label>
          <select id="urgency" name="urgency" value={form.urgency} onChange={handleChange}>
            <option value="ACTIVE">Active</option><option value="URGENT">Urgent</option></select></div>
        <div className="field"><label htmlFor="hospital">Hospital / Blood Bank</label>
          <input id="hospital" name="hospital" value={form.hospital} onChange={handleChange} /></div>
        <div className="field"><label htmlFor="city">City</label>
          <input id="city" name="city" value={form.city} onChange={handleChange} /></div>
        <div className="field"><label htmlFor="phone">Contact Number</label>
          <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} /></div>
        {error && <p className="error" role="alert">{error}</p>}
        {done && (
          <p className="success" role="status">
            Your request has been posted (demo, saved on this device). View it on Find Blood or your Dashboard.
          </p>
        )}
        <Button type="submit" disabled={submitting}>{submitting ? "Posting..." : "Post Request"}</Button>
      </form>
      <p className="notice">In an emergency, contact your hospital or a licensed blood bank directly. This app is a frontend demo and does not notify real donors.</p>
    </section>
  );
}
