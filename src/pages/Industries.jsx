import { usePageMeta } from "../lib/usePageMeta";
import { Link } from "react-router-dom";

export default function Industries() {
  usePageMeta("/industries");
  return (
    <main id="main">

<section className="page-hero" aria-labelledby="industries-title"><div className="page-hero-copy"><div className="eyebrow">Industries</div><h1 id="industries-title">Automation for the work your business does.</h1><p>We learn how your team works before suggesting what to connect or automate.</p><div className="button-row"><Link to="/contact" className="button button-coral">Talk about your process <span aria-hidden="true">→</span></Link><Link to="/services" className="button button-light">Explore services</Link></div></div><div className="page-hero-art" aria-label="Industries TaskCircuit supports"><div className="art-card"><div className="art-card-top"><span>Business processes</span><span>Many types</span></div><div className="art-row"><span className="art-dot filled" /><span>Customer requests</span></div><div className="art-row"><span className="art-dot" /><span>Orders and operations</span></div><div className="art-row"><span className="art-dot" /><span>Finance and reporting</span></div></div></div></section>
<section className="home-section"><div className="home-section-heading"><div className="eyebrow">Who we help</div><h2>Growing teams in different industries.</h2><p>These are examples of businesses with repeated steps that may be worth improving.</p></div><div className="team-grid industry-team-grid">
<article className="team-card"><div className="card-icon" aria-hidden="true">✳</div><h2>Startups</h2><p>Connect early tools and reduce repeated admin as the team grows.</p></article>
<article className="team-card"><div className="card-icon" aria-hidden="true">▤</div><h2>Retail</h2><p>Help keep customer messages, orders, and follow-ups moving.</p></article>
<article className="team-card"><div className="card-icon" aria-hidden="true">⇄</div><h2>Logistics</h2><p>Share updates across requests, schedules, and handoffs.</p></article>
<article className="team-card"><div className="card-icon" aria-hidden="true">₦</div><h2>Finance and accounting</h2><p>Reduce repeated entry and organize information for review and reporting.</p></article>
<article className="team-card"><div className="card-icon" aria-hidden="true">▣</div><h2>Education</h2><p>Make routine enquiries, reminders, and admin tasks easier to manage.</p></article>
<article className="team-card"><div className="card-icon" aria-hidden="true">⌂</div><h2>Real estate</h2><p>Reply to listing enquiries quickly, share property details, book viewings, and remind agents to follow up.</p></article>
<article className="team-card"><div className="card-icon" aria-hidden="true">✚</div><h2>Health</h2><p>Send appointment reminders, answer common patient questions, and keep enquiries and follow-ups organised for clinics, pharmacies, and wellness businesses.</p></article>
</div></section>
<section className="cta-band"><div className="cta-band-copy"><h2>Your process is the best place to start.</h2><p>Tell us what takes time and we’ll help you assess whether automation fits.</p></div><Link to="/contact" className="button">Book a free audit <span aria-hidden="true">↗</span></Link></section>

    </main>
  );
}
