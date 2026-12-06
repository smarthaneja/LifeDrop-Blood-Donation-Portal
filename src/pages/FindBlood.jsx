import { useState, useEffect } from "react";
import Button from "../components/Button.jsx";
import LoadingSpinner from "../components/LoadingSpinner.jsx";
import { bloodGroups } from "../data/mockData.js";
import { fetchBloodRequests } from "../services/api.js";

const emptyFilters = { bloodGroup: "", city: "", hospital: "", units: "" };

export default function FindBlood() {
  const [filters, setFilters] = useState(emptyFilters);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  // Pledges are saved in localStorage so the Dashboard can show them in Donation History.
  const [pledges, setPledges] = useState(() => JSON.parse(localStorage.getItem("pledges") || "[]"));

  const handleChange = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });

  // Promise: fetchBloodRequests returns a Promise; .then handles success, .catch errors, .finally stops the spinner.
  const search = (f) => {
    setLoading(true);
    setError("");
    fetchBloodRequests(f)
      .then((data) => setResults(data))
      .catch(() => setError("Could not load requests. Please try again."))
      .finally(() => setLoading(false));
  };

  // useEffect: load all requests once when the page opens.
  useEffect(() => { search(emptyFilters); }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    search(filters);
  };
  const togglePledge = (r) => {
    const already = pledges.some((p) => p.requestId === r.id);
    const today = new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
    const updated = already
      ? pledges.filter((p) => p.requestId !== r.id)
      : [{ requestId: r.id, date: today, location: r.hospital, bloodGroup: r.bloodGroup, units: "1 unit", status: "Pledged" }, ...pledges];
    setPledges(updated);
    localStorage.setItem("pledges", JSON.stringify(updated));
  };
  const clearFilters = () => { setFilters(emptyFilters); search(emptyFilters); };

  return (
    <section className="page container">
      <div className="page-head"><h1>Find Blood When Every Second Matters</h1><p>Search sample requests (fictional data).</p></div>
      <form className="card search-form" onSubmit={handleSearch}>
        <div className="field"><label htmlFor="bg">Blood Group</label>
          <select id="bg" name="bloodGroup" value={filters.bloodGroup} onChange={handleChange}>
            <option value="">Any</option>{bloodGroups.map((g) => <option key={g}>{g}</option>)}</select></div>
        <div className="field"><label htmlFor="city">City</label><input id="city" name="city" value={filters.city} onChange={handleChange} /></div>
        <div className="field"><label htmlFor="hospital">Hospital / Location</label><input id="hospital" name="hospital" value={filters.hospital} onChange={handleChange} /></div>
        <div className="field"><label htmlFor="units">Required Units (min)</label><input id="units" name="units" type="number" min="1" value={filters.units} onChange={handleChange} /></div>
        <div className="btn-row"><Button type="submit">Search</Button><Button type="button" variant="outline" onClick={clearFilters}>Clear Filters</Button></div>
      </form>

      {loading ? <LoadingSpinner /> : error ? (
        <div className="card empty"><h3>Something went wrong</h3><p className="error" role="alert">{error}</p></div>
      ) : results.length === 0 ? (
        <div className="card empty"><h3>No matching requests found</h3><p className="muted">Try changing or clearing your filters.</p></div>
      ) : (
        <>
          <p className="muted" role="status">{results.length} request(s) found</p>
          <div className="grid grid-3">
            {results.map((r) => (
              <article key={r.id} className={`card request ${r.urgency === "URGENT" ? "urgent" : ""}`}>
                <div className="row-between"><span className="blood-group sm">{r.bloodGroup}</span><span className={`status status-${r.urgency.toLowerCase()}`}>{r.urgency}</span></div>
                <h3>{r.hospital}</h3>
                <p className="muted">📍 {r.city} · {r.distance}<br />🩸 {r.units} units needed</p>
                <Button variant="outline" onClick={() => togglePledge(r)}>{pledges.some((p) => p.requestId === r.id) ? "Pledged ✓ · Undo" : "Contact / Help"}</Button>
              </article>
            ))}
          </div>
        </>
      )}
      <p className="notice">Blood availability and eligibility must be verified by qualified healthcare professionals and authorized blood centers.</p>
    </section>
  );
}
