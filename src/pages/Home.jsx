import { useState } from "react";
import Button from "../components/Button.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import { StatCard, FeatureCard, CampaignCard, TestimonialCard, BloodCard } from "../components/Cards.jsx";
import { stats, features, steps, compatibility, campaigns, impact, testimonials, trust, galleryImages } from "../data/mockData.js";

export default function Home() {
  // Ids of the drives the visitor joined (saved in localStorage, no backend).
  const [joined, setJoined] = useState(() => JSON.parse(localStorage.getItem("joinedDrives") || "[]"));
  const toggleJoin = (id) => {
    const updated = joined.includes(id) ? joined.filter((j) => j !== id) : [...joined, id];
    setJoined(updated);
    localStorage.setItem("joinedDrives", JSON.stringify(updated));
  };

  return (
    <>
      <section className="hero container">
        <div className="hero-text">
          <span className="badge-lg">🩸 Emergency Blood Network</span>
          <h1>Every Drop Brings Hope to <span className="highlight">Children Fighting Cancer.</span></h1>
          <p>Your donation takes only a few minutes, but its impact can last a lifetime. Connect directly with patients, blood banks, and hospitals when every second counts.</p>
          <div className="btn-row"><Button to="/register">Become a Donor</Button><Button to="/find-blood" variant="outline">Find Blood</Button></div>
          <p className="muted small">Someone needs blood → Someone can help</p>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="ring ring-1"></div><div className="ring ring-2"></div>
          <div className="blood-drop"></div>
          <div className="impact-card card-one"><strong>12,480+</strong>REGISTERED DONORS</div>
          <div className="impact-card card-two"><strong>24/7</strong>EMERGENCY SUPPORT</div>
          <div className="impact-card card-three"><strong>8,920+</strong>LIVES SUPPORTED</div>
        </div>
      </section>

      <section className="section container">
        <div className="grid grid-4">{stats.map((s) => <StatCard key={s.label} {...s} />)}</div>
      </section>

      <section className="section container">
        <SectionTitle eyebrow="Features" title="Everything in one portal" subtitle="Tools for donors, patients and volunteers." />
        <div className="grid grid-4">{features.map((f) => <FeatureCard key={f.title} {...f} />)}</div>
      </section>

      <section className="section alt">
        <div className="container">
          <SectionTitle eyebrow="Process" title="How LifeDrop Works" />
          <ol className="timeline">
            {steps.map((s) => (
              <li key={s.no} className="card step"><span className="step-no">{s.no}</span><h3>{s.title}</h3><p>{s.text}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section container" id="compatibility">
        <SectionTitle eyebrow="Reference" title="Blood Compatibility" />
        <div className="grid grid-4">{compatibility.map((b) => <BloodCard key={b.group} {...b} />)}</div>
        <p className="notice">Compatibility information is provided for educational reference only. Always verify compatibility with qualified healthcare professionals and authorized blood centers.</p>
      </section>

      <section className="section alt" id="campaigns">
        <div className="container">
          <SectionTitle eyebrow="Campaigns" title="Donation Campaigns" subtitle="Sample drives (fictional data)." />
          <div className="grid grid-3">{campaigns.map((c) => <CampaignCard key={c.id} c={c} joined={joined.includes(c.id)} onJoin={toggleJoin} />)}</div>
        </div>
      </section>

      <section className="section container">
        <SectionTitle eyebrow="Impact" title="Where your donation goes" />
        <div className="grid grid-4">
          {impact.map((i) => (
            <article key={i.title} className="card feature-card"><div className="icon-box" aria-hidden="true">{i.icon}</div><h3>{i.title}</h3><p>{i.text}</p></article>
          ))}
        </div>
      </section>

      <section className="section container" id="gallery">
        <SectionTitle eyebrow="Gallery" title="Moments from our drives" subtitle="Sample illustrations for demonstration." />
        <div className="grid grid-4">
          {galleryImages.map((img) => (
            <figure key={img.id} className="gallery-item">
              <img src={img.src} alt={img.alt} loading="lazy" />
              <figcaption>{img.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <SectionTitle eyebrow="Stories" title="What people say" subtitle="Sample testimonials for demonstration." />
          <div className="grid grid-3">{testimonials.map((t) => <TestimonialCard key={t.id} t={t} />)}</div>
        </div>
      </section>

      <section className="section container">
        <SectionTitle eyebrow="Trust & Safety" title="Designed with care" />
        <div className="grid grid-5">
          {trust.map((t) => <article key={t.title} className="card trust-card"><div className="icon-box" aria-hidden="true">{t.icon}</div><h3>{t.title}</h3><p>{t.text}</p></article>)}
        </div>
      </section>

      <section className="container section">
        <div className="cta">
          <h2>Ready to make a difference?</h2>
          <p>One donation can become someone's second chance.</p>
          <div className="btn-row center"><Button to="/register" variant="light">Become a Donor</Button><Button to="/find-blood" variant="outlineLight">Find Blood</Button></div>
        </div>
      </section>
    </>
  );
}
