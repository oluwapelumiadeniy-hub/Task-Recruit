import { usePageMeta } from "../lib/usePageMeta";
import { Link } from "react-router-dom";
import Testimonials from "../components/Testimonials";

export default function Home() {
  usePageMeta("/");
  return (
    <main id="main">

<section className="automation-hero" aria-labelledby="hero-title">
<div className="automation-copy">
<div className="eyebrow">AI and automation for growing businesses</div>
<h1 id="hero-title">Automate the busywork.<br /><span>Grow faster.</span></h1>
<p>We build AI workflows that handle the repetitive work, so your team can focus on growth.</p>
<div className="button-row"><Link to="/contact" className="button button-coral">Book a free automation audit <span aria-hidden="true">→</span></Link><Link to="/services" className="button button-outline">See what we automate</Link></div>
<div className="hero-tagline">Trusted by growing businesses like <strong>Flourish Apparel</strong> and <strong>PropertyFlow</strong></div>
</div>
<div className="circuit-scene" role="img" aria-label="Example TaskCircuit lead workflow: messages from WhatsApp, Instagram, the website form and Gmail go to an AI and n8n hub, which creates a contact in HubSpot, alerts the team in Slack, books a call in Google Calendar and sends an invoice with Paystack.">
<div className="circuit-board"><div className="circuit-caption"><span>Example lead workflow</span><span className="flow-live">Running</span></div>
<div className="flow" aria-hidden="true">
<svg className="flow-wires" viewBox="0 0 460 300" preserveAspectRatio="none"><g className="wire-base"><path d="M126 42C150 42 150 150 180 150" /><path d="M126 114C150 114 150 150 180 150" /><path d="M126 186C150 186 150 150 180 150" /><path d="M126 258C150 258 150 150 180 150" /><path d="M280 150C312 150 312 42 334 42" /><path d="M280 150C312 150 312 114 334 114" /><path d="M280 150C312 150 312 186 334 186" /><path d="M280 150C312 150 312 258 334 258" /></g><g className="wire-pulse"><path className="p1" pathLength="100" d="M126 42C150 42 150 150 180 150" /><path className="p2" pathLength="100" d="M126 114C150 114 150 150 180 150" /><path className="p3" pathLength="100" d="M126 186C150 186 150 150 180 150" /><path className="p4" pathLength="100" d="M126 258C150 258 150 150 180 150" /><path className="p5" pathLength="100" d="M280 150C312 150 312 42 334 42" /><path className="p6" pathLength="100" d="M280 150C312 150 312 114 334 114" /><path className="p7" pathLength="100" d="M280 150C312 150 312 186 334 186" /><path className="p8" pathLength="100" d="M280 150C312 150 312 258 334 258" /></g></svg>
<div className="fnode in n1" style={{ "--x": "64", "--y": "42" }}><span className="ficon i-wa"><svg viewBox="0 0 32 32" fill="none"><path d="M16 5a11 11 0 0 0-9.5 16.5L5 27l5.7-1.5A11 11 0 1 0 16 5Z" stroke="#fff" strokeWidth="2.2" strokeLinejoin="round" /><path d="M12 12.5c0 4 3.5 7.5 7.5 7.5l1.5-2-2.2-1.1-1 1c-1.5-.6-2.8-1.9-3.4-3.4l1-1L14.3 11Z" fill="#fff" /></svg></span><span className="ftext"><strong>WhatsApp</strong><small>New message</small></span></div><div className="fnode in n2" style={{ "--x": "64", "--y": "114" }}><span className="ficon i-ig"><svg viewBox="0 0 32 32" fill="none"><path d="M7 8h18a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H14l-6 4v-4H7a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3Z" stroke="#fff" strokeWidth="2.2" strokeLinejoin="round" /><path d="M16 19.5s-4-2.4-4-5a2 2 0 0 1 4-.6 2 2 0 0 1 4 .6c0 2.6-4 5-4 5Z" fill="#fff" /></svg></span><span className="ftext"><strong>Instagram</strong><small>DM received</small></span></div><div className="fnode in n3" style={{ "--x": "64", "--y": "186" }}><span className="ficon i-form"><svg viewBox="0 0 32 32" fill="none"><rect x="4" y="6" width="24" height="20" rx="4" stroke="currentColor" strokeWidth="2" /><path d="M4 12h24M10 17h12M10 21h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg></span><span className="ftext"><strong>Web form</strong><small>New enquiry</small></span></div><div className="fnode in n4" style={{ "--x": "64", "--y": "258" }}><span className="ficon i-mail"><svg viewBox="0 0 32 32" fill="none"><rect x="4" y="8" width="24" height="17" rx="3" fill="#fff" stroke="#f0d6cf" /><path d="m5 10 11 8 11-8" stroke="#ea4335" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg></span><span className="ftext"><strong>Gmail</strong><small>Email lead</small></span></div>
<div className="fhub" style={{ "--x": "230", "--y": "150" }}><span className="hub-icon"><svg viewBox="0 0 32 32" fill="none"><path d="M8 9h7l4 7h6M8 23h7l4-7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /><circle cx="7" cy="9" r="3" fill="currentColor" /><circle cx="7" cy="23" r="3" fill="currentColor" /><circle cx="26" cy="16" r="3" fill="currentColor" /></svg><b className="ai-badge">AI</b></span><strong>AI + n8n</strong><small>Reads, replies, routes</small></div>
<div className="fnode out n5" style={{ "--x": "396", "--y": "42" }}><span className="ficon i-crm"><svg viewBox="0 0 32 32" fill="none"><rect x="5" y="7" width="22" height="18" rx="3" stroke="#fff" strokeWidth="2.2" /><circle cx="12" cy="14" r="2.6" fill="#fff" /><path d="M8 21c.6-2.3 2-3.4 4-3.4s3.4 1.1 4 3.4M19 13h5M19 17h4" stroke="#fff" strokeWidth="2" strokeLinecap="round" /></svg></span><span className="ftext"><strong>HubSpot</strong><small>New contact</small></span></div><div className="fnode out n6" style={{ "--x": "396", "--y": "114" }}><span className="ficon i-slack"><svg viewBox="0 0 32 32" fill="none"><path d="M12.5 6v20M19.5 6v20M6 12.5h20M6 19.5h20" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" /></svg></span><span className="ftext"><strong>Slack</strong><small>Team alerted</small></span></div><div className="fnode out n7" style={{ "--x": "396", "--y": "186" }}><span className="ficon i-cal"><svg viewBox="0 0 32 32" fill="none"><rect x="5" y="7" width="22" height="20" rx="3" fill="#fff" /><path d="M5 10a3 3 0 0 1 3-3h16a3 3 0 0 1 3 3v3H5Z" fill="#1a73e8" /><path d="M11 4v5M21 4v5" stroke="#1a73e8" strokeWidth="2.2" strokeLinecap="round" /><path d="m11.5 19.5 3 3 6-6" stroke="#1a73e8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg></span><span className="ftext"><strong>Calendar</strong><small>Call booked</small></span></div><div className="fnode out n8" style={{ "--x": "396", "--y": "258" }}><span className="ficon i-pay"><svg viewBox="0 0 32 32" fill="none"><path d="M9 4h14v24l-3.5-2-3.5 2-3.5-2L9 28Z" stroke="#fff" strokeWidth="2.2" strokeLinejoin="round" /><path d="M13 11h6M13 15h6M13 19h4" stroke="#fff" strokeWidth="2" strokeLinecap="round" /></svg></span><span className="ftext"><strong>Paystack</strong><small>Invoice sent</small></span></div>
</div>
<div className="diagram-note">Leads in → AI + n8n → work done</div>
</div>
</div>
</section>
<section className="pain-band" aria-label="Common business slowdowns"><div className="pain-intro"><div className="eyebrow">Sound familiar?</div><h2>Too much work done by hand?</h2></div><div className="pain-card">Chasing leads manually?</div><div className="pain-card">Copy-pasting between apps?</div><div className="pain-card">Slow replies to customers?</div></section>
<section className="home-section" aria-labelledby="services-preview-title">
<div className="home-section-heading"><div className="eyebrow">Services</div><h2 id="services-preview-title">Make repetitive work easier.</h2><p>We connect the tools you already use and set up practical AI workflows around the way your business works.</p></div>
<div className="services-grid">
<article className="service-card"><div className="service-icon" aria-hidden="true">↗</div><h3>Workflow automation</h3><p>Connect apps and move routine work along automatically.</p></article>
<article className="service-card"><div className="service-icon" aria-hidden="true">✳</div><h3>AI assistants</h3><p>Help answer common questions and handle everyday tasks.</p></article>
<article className="service-card"><div className="service-icon" aria-hidden="true">◎</div><h3>Lead and CRM automation</h3><p>Keep lead details current and remind your team to follow up.</p></article>
</div>
<div className="section-link"><Link to="/services" className="text-link">See all services and packages <span aria-hidden="true">→</span></Link></div>
</section>
<section className="home-section" aria-labelledby="crm-video-title">
<div className="crm-video">
<div className="crm-video-player"><video controls playsInline preload="none" poster="/media/taskcircuit-crm-advert-poster.jpg" aria-label="Advert: a CRM TaskCircuit built, shown on a phone"><source src="/media/taskcircuit-crm-advert.mp4" type="video/mp4" />Your browser can’t play this video.</video></div>
<div className="crm-video-copy"><div className="eyebrow">See a CRM we built</div><h2 id="crm-video-title">Your own CRM, built around how you work.</h2><p>Enquiries from your website land in one place. Follow-ups, WhatsApp replies, invoices and payment reminders run on time, and your numbers are always up to date.</p><ul className="crm-video-points"><li>Every enquiry captured automatically</li><li>Reminders so no follow-up is missed</li><li>Invoices and payment reminders</li><li>Works on your phone and laptop</li></ul><Link to="/contact" className="button">Book a consultation <span aria-hidden="true">↗</span></Link></div>
</div>
</section>
<section className="home-section tight" aria-labelledby="workflow-preview-title">
<div className="home-section-heading"><div className="eyebrow">Example</div><h2 id="workflow-preview-title">A new lead can trigger the next steps.</h2><p>A sample flow: fewer manual steps, with a person still able to review or take over.</p></div>
<div className="workflow-compare"><article className="workflow-card"><div className="workflow-label">Before</div><div className="flow-chain"><span className="flow-chip">Check for a lead</span><span className="flow-arrow">→</span><span className="flow-chip">Write a reply</span><span className="flow-arrow">→</span><span className="flow-chip">Remember to follow up</span></div></article><article className="workflow-card after"><div className="workflow-label">After · example</div><div className="flow-chain"><span className="flow-chip">New lead</span><span className="flow-arrow">→</span><span className="flow-chip">WhatsApp reply</span><span className="flow-arrow">→</span><span className="flow-chip">CRM update</span><span className="flow-arrow">→</span><span className="flow-chip">Reminder</span></div></article></div>
<div className="section-link"><Link to="/how-it-works" className="text-link">See how a project works <span aria-hidden="true">→</span></Link></div>
</section>
<section className="home-section" aria-labelledby="results-preview-title">
<div className="home-section-heading"><div className="eyebrow">Results</div><h2 id="results-preview-title">Measure what gets better.</h2><p>We track time saved, reply speed, and follow-ups with you. No invented numbers. Just results measured on your own process.</p></div>
<div className="metric-list"><div className="metric-card"><strong>Hours saved</strong><span>Compare time spent before and after.</span></div><div className="metric-card"><strong>Faster replies</strong><span>Track the time to first response.</span></div><div className="metric-card"><strong>Follow-ups</strong><span>See whether the next step happens on time.</span></div></div>
<div className="section-link"><Link to="/results" className="text-link">See how we measure results <span aria-hidden="true">→</span></Link></div>
</section>
<section className="home-section" aria-labelledby="home-clients-title"><div className="home-section-heading"><div className="eyebrow">Client feedback</div><h2 id="home-clients-title">Businesses we’ve helped.</h2><p>What clients say after working with TaskCircuit.</p></div><Testimonials />
<div className="case-teaser"><div><span className="pilot-badge">Case study</span><h3>Flourish Apparel: orders, customer messages and sales in one workflow</h3><p>How we mapped a fashion brand’s daily admin and built a workflow around it.</p></div><Link to="/results#case-study" className="button button-coral">Read the case study <span aria-hidden="true">→</span></Link></div>
</section>
<section className="cta-band" aria-labelledby="home-cta-title"><div className="cta-band-copy"><h2 id="home-cta-title">Ready to make work lighter?</h2><p>Tell us what slows your team down. We’ll help you find a place to start.</p></div><Link to="/contact" className="button">Book a free automation audit <span aria-hidden="true">↗</span></Link></section>

    </main>
  );
}
