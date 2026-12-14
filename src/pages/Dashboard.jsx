import { Navigate } from "react-router-dom";
import Button from "../components/Button.jsx";
import { demoDonor, donationHistory } from "../data/mockData.js";
import { getMyRequests } from "../services/api.js";
import { useApp } from "../context/AppContext.jsx";

export default function Dashboard() {
  const { loggedIn } = useApp(); // useContext
  // Conditional redirect: visitors who are not logged in are sent to /login.
  if (!loggedIn) return <Navigate to="/login" replace />;

  // Demo only: read the donor saved by the Register page (if any).
  const saved = JSON.parse(localStorage.getItem("donor") || "null");
  const myRequests = getMyRequests();
  const pledges = JSON.parse(localStorage.getItem("pledges") || "[]");
  // A newly registered donor starts with an empty history; the demo donor sees the sample history.
  const history = [...pledges, ...(saved ? [] : donationHistory)];
  const completed = history.filter((d) => d.status === "Completed");
  // Next eligible date = 90 days after the latest completed donation.
  const daysSince = completed.length ? Math.floor((Date.now() - new Date(completed[0].date)) / 86400000) : 90;
  const nextEligibleDays = Math.max(0, 90 - daysSince);
  const donor = { ...demoDonor, ...(saved && { name: saved.name, bloodGroup: saved.bloodGroup }), totalDonations: completed.length, livesSupported: completed.length * 3, nextEligibleDays };
  const progress = Math.round(((90 - donor.nextEligibleDays) / 90) * 100);
  const cards = [["Blood Group", donor.bloodGroup], ["Total Donations", donor.totalDonations], ["Lives Supported", donor.livesSupported], ["Donor Status", donor.nextEligibleDays === 0 ? "Eligible Now" : donor.status]];
  const actions = [["🆘", "Request Blood", "/request-blood"], ["🔎", "Find Blood", "/find-blood"], ["🩸", "Donate Now", "/register"], ["📣", "View Campaigns", "/#campaigns"], ["💬", "Contact Support", "/contact"]];

  return (
    <section className="page container">
      <div className="page-head"><h1>Welcome back, {donor.name}</h1><p>Here is your donation impact.</p></div>
      <div className="grid grid-4">{cards.map(([l, v]) => <div key={l} className="card stat-card"><strong>{v}</strong><span>{l}</span></div>)}</div>
      <div className="card impact-panel">
        <h2>Your contribution is making a difference.</h2>
        <p>Next eligible donation: <b>{donor.nextEligibleDays} days</b></p>
        <div className="progress" role="progressbar" aria-valuenow={progress} aria-valuemin="0" aria-valuemax="100"><div style={{ width: `${progress}%` }}></div></div>
        <p className="muted small">Sample figures. Real eligibility is decided by medical professionals.</p>
      </div>
      <h2>Quick Actions</h2>
      <div className="grid grid-5">{actions.map(([i, t, to]) => <div key={t} className="card feature-card"><div className="icon-box" aria-hidden="true">{i}</div><Button to={to} variant="outline">{t}</Button></div>)}</div>
      <h2>My Blood Requests</h2>
      <div className="table-wrap card">
        <table>
          <thead><tr><th>Date</th><th>Patient</th><th>Hospital</th><th>Blood Group</th><th>Units</th><th>Status</th></tr></thead>
          <tbody>{myRequests.length === 0 && <tr><td colSpan="6">No requests yet. Use Request Blood to post one.</td></tr>}
          {myRequests.map((r) => (
            <tr key={r.id}><td>{r.date}</td><td>{r.patientName}</td><td>{r.hospital}, {r.city}</td><td>{r.bloodGroup}</td><td>{r.units}</td>
              <td><span className={`status status-${r.urgency.toLowerCase()}`}>{r.urgency}</span></td></tr>
          ))}</tbody>
        </table>
      </div>
      <h2>Donation History</h2>
      <div className="table-wrap card">
        <table>
          <thead><tr><th>Date</th><th>Location</th><th>Blood Group</th><th>Units</th><th>Status</th></tr></thead>
          <tbody>{history.length === 0 && <tr><td colSpan="5">No donations yet. Find a request and click Contact / Help to pledge.</td></tr>}
          {history.map((d) => (
            <tr key={d.requestId ? "p" + d.requestId : d.id}><td>{d.date}</td><td>{d.location}</td><td>{d.bloodGroup}</td><td>{d.units}</td>
              <td><span className={`status ${d.status === "Completed" ? "status-active" : "status-upcoming"}`}>{d.status}</span></td></tr>
          ))}</tbody>
        </table>
      </div>
    </section>
  );
}
