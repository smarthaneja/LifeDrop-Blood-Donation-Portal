// Small reusable cards. Each one receives its data through props.
import Button from "./Button.jsx";

export function StatCard({ value, label }) {
  return <div className="card stat-card"><strong>{value}</strong><span>{label}</span></div>;
}
export function FeatureCard({ icon, title, description, to, cta }) {
  return (
    <article className="card feature-card">
      <div className="icon-box" aria-hidden="true">{icon}</div>
      <h3>{title}</h3><p>{description}</p>
      <Button to={to} variant="ghost">{cta} →</Button>
    </article>
  );
}
export function CampaignCard({ c, joined, onJoin }) {
  // Progress is a simple calculation: collected / needed (+1 unit if the visitor joined).
  const collected = c.collected + (joined ? 1 : 0);
  const pct = Math.round((collected / c.needed) * 100);
  return (
    <article className={`card campaign-card ${c.status === "URGENT" ? "urgent" : ""}`}>
      <div className="row-between">
        <span className={`status status-${c.status.toLowerCase()}`}>{c.status}</span>
        <span className="pill">{c.bloodGroup}</span>
      </div>
      <h3>{c.title}</h3>
      <p className="muted">📍 {c.location}<br />📅 {c.date}</p>
      <div className="progress" role="progressbar" aria-valuenow={pct} aria-valuemin="0" aria-valuemax="100">
        <div style={{ width: `${pct}%` }}></div>
      </div>
      <p className="muted small">{collected} of {c.needed} units · {pct}%</p>
      <Button variant="outline" onClick={() => onJoin(c.id)}>{joined ? "Joined ✓ · Leave" : "Join Drive"}</Button>
    </article>
  );
}
export function TestimonialCard({ t }) {
  return (
    <article className="card testimonial">
      <p>“{t.quote}”</p>
      <div className="person"><span className="avatar">{t.initials}</span><div><strong>{t.name}</strong><small>{t.role} · sample</small></div></div>
    </article>
  );
}
export function BloodCard({ group, donateTo, receiveFrom, universalDonor }) {
  return (
    <article className={`card blood-card ${universalDonor ? "universal" : ""}`}>
      <div className="blood-group">{group}</div>
      {universalDonor && <span className="status status-urgent">Universal Donor</span>}
      <p><b>Can Donate To</b><br />{donateTo.join(", ")}</p>
      <p><b>Can Receive From</b><br />{receiveFrom.join(", ")}</p>
    </article>
  );
}
export function EligibilityCard() {
  const items = ["Age: generally 18–65 years", "Weight: generally 50 kg or more", "Good general health on the day", "Interval: usually 3–4 months between donations", "Medical screening before every donation"];
  return (
    <aside className="card eligibility">
      <h3>Eligibility at a glance</h3>
      <ul>{items.map((i) => <li key={i}>✔ {i}</li>)}</ul>
      <p className="muted small">Eligibility must be confirmed by qualified medical professionals.</p>
    </aside>
  );
}
