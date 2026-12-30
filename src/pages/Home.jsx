import { usePageMeta } from "../lib/usePageMeta";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import Testimonials from "../components/Testimonials";

const SLIDE_MS = 10000;

function Workflow() {
  return (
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
  );
}

const KPIS = [["Sales this month", "₦8.4M", "+18%"], ["New leads", "64", "+12"], ["Money owed to you", "₦1.2M", "5 reminders sent"]];
const BARS = [42, 55, 48, 66, 60, 78, 72, 90];

function Dashboard() {
  return (
    <div className="dash-scene" role="img" aria-label="Example business dashboard: sales this month ₦8.4 million, up 18 percent; 64 new leads; ₦1.2 million owed with 5 reminders sent automatically; a sales chart rising week by week; and the next actions for the team.">
      <div className="dash-card" aria-hidden="true">
        <div className="done-top"><span>Your business at a glance</span><span className="done-live">Live</span></div>
        <div className="dash-kpis">{KPIS.map(([l, v, d]) => (<div className="dash-kpi" key={l}><small>{l}</small><strong>{v}</strong><em>{d}</em></div>))}</div>
        <div className="dash-chart"><span className="dash-chart-label">Weekly sales</span><div className="dash-bars">{BARS.map((h, i) => <i key={i} style={{ "--h": h + "%", "--d": i * 70 + "ms" }} />)}</div></div>
        <div className="dash-todo"><span>✓ Morning report sent to the owner</span><span>✓ 3 hot leads assigned to sales</span><span>✓ Stock running low: reorder alert sent</span></div>
      </div>
      <div className="chat-caption"><strong>Example.</strong> Every number, without asking anyone for it.</div>
    </div>
  );
}

const DONE = [
  ["Customer enquiries answered", "WhatsApp, email, Instagram, website", "47"],
  ["New leads saved and assigned", "Sales team notified", "9"],
  ["Invoices sent", "Payment reminders followed up", "12"],
  ["Records updated", "No copying between apps", "126"],
  ["Daily sales report", "Sent to you at 8:00am", "✓"],
];

function DoneToday() {
  return (
    <div className="done-scene" role="img" aria-label="Example: work a TaskCircuit system finished on its own today. 47 customer enquiries answered across WhatsApp, email, Instagram and the website; 9 new leads saved and assigned; 12 invoices sent with reminders; 126 records updated; daily sales report sent at 8am.">
      <div className="done-card" aria-hidden="true">
        <div className="done-top"><span>Done for you today</span><span className="done-live">Running</span></div>
        {DONE.map(([t, s, n]) => (<div className="done-row" key={t}><span className="done-tick">✓</span><span className="done-text"><strong>{t}</strong><small>{s}</small></span><span className="done-num">{n}</span></div>))}
        <div className="done-foot">Hours of staff time saved this week: <strong>31</strong></div>
      </div>
      <div className="chat-caption"><strong>Example.</strong> Work finished without anyone touching it.</div>
    </div>
  );
}

const PAINS = [
  "Your staff spend hours copying information from one place to another.",
  "Customers wait hours for a reply, on WhatsApp, email and Instagram.",
  "Leads come in, and nobody follows up.",
  "You chase payments one by one, and still can’t say who owes you.",
  "Reports take days to put together, so decisions are guesswork.",
  "Everything depends on you. When you step away, work stops.",
];

function DoneTodayWrap() { return <DoneToday />; }

const SLIDES = [
  {
    eyebrow: "AI and automation for growing businesses",
    title: <>Automate the busywork. <span>Grow faster.</span></>,
    text: "We build AI workflows that handle the repetitive work, so your team can focus on growth.",
    visual: Workflow,
    label: "Automate the busywork",
  },
  {
    eyebrow: "Business automation and AI integration",
    title: <>Stop doing by hand <span>what a system can do.</span></>,
    text: "Replying customers, chasing payments, sending invoices, updating records, putting reports together. We connect your tools and add AI so this work runs on its own, and your team gets hours back every week.",
    visual: DoneTodayWrap,
    label: "Stop doing it by hand",
  },
  {
    eyebrow: "Business automation and AI integration",
    title: <>Run your business <span>like a big company.</span></>,
    text: "Big companies have systems that answer customers, track every sale, follow up on payments and send reports on their own. We set up the same for growing Nigerian businesses, at a price that makes sense.",
    visual: Dashboard,
    label: "Run like a big company",
  },
];

function HeroScreen() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [cycle, setCycle] = useState(0);
  const reduce = useRef(typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
  // The progress bar is the only clock: when its fill finishes, the next screen shows.
  // Pausing the bar pauses the slideshow too, so the two can never drift apart.
  const next = () => { setActive((a) => (a + 1) % SLIDES.length); setCycle((c) => c + 1); };
  const go = (i) => { setActive(i); setCycle((c) => c + 1); };
  return (
    <section className={`automation-hero hero-screen${paused ? " is-paused" : ""}`} aria-roledescription="carousel" aria-label="What TaskCircuit does"
      onFocus={(e) => e.target.matches?.(":focus-visible") && setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="hero-slides">
        {SLIDES.map((sl, i) => {
          const Visual = sl.visual;
          const on = i === active;
          const H = i === 0 ? "h1" : "h2";
          return (
            <div key={i} className={`hero-slide${on ? " is-active" : ""}`} aria-hidden={!on} inert={on ? undefined : ""} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${SLIDES.length}`}>
              <div className="automation-copy">
                <div className="eyebrow">{sl.eyebrow}</div>
                <H className="hero-h" id={i === 0 ? "hero-title" : undefined}>{sl.title}</H>
                <p>{sl.text}</p>
                <div className="button-row"><Link to="/contact" className="button button-coral" tabIndex={on ? 0 : -1}>Book a free call <span aria-hidden="true">→</span></Link><Link to="/services" className="button button-outline" tabIndex={on ? 0 : -1}>See what we do</Link></div>
                <div className="hero-tagline">Trusted by growing businesses like <strong>Flourish Apparel</strong> and <strong>PropertyFlow</strong></div>
              </div>
              <div className="hero-visual"><Visual /></div>
            </div>
          );
        })}
      </div>
      <div className="hero-dots" role="tablist" aria-label="Choose a slide" onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)} onPointerLeave={() => setPaused(false)}>
        {SLIDES.map((sl, i) => (
          <button key={i} type="button" role="tab" aria-selected={i === active} aria-label={sl.label} className={`hero-dot${i === active ? " is-active" : ""}`} onClick={() => go(i)}>
            <span className="hero-dot-bar"><i key={i === active ? cycle : "off"} style={{ animationDuration: SLIDE_MS + "ms" }} onAnimationEnd={i === active && !reduce.current ? next : undefined} /></span>
            <span className="hero-dot-label">{sl.label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  usePageMeta("/");
  return (
    <main id="main">

<HeroScreen />

<section className="home-section" aria-labelledby="pain-title">
<div className="home-section-heading"><div className="eyebrow">Does this sound like your business?</div><h2 id="pain-title">Your team works hard. Time and money still leak away.</h2><p>If you nodded at two or more of these, we can help.</p></div>
<div className="pain-grid">{PAINS.map((p) => <div className="pain-item" key={p}>{p}</div>)}</div>
</section>

<section className="home-section tight" aria-labelledby="fix-title">
<div className="home-section-heading"><div className="eyebrow">What we set up for you</div><h2 id="fix-title">Simple tools that do the work for you.</h2><p>You don’t need to understand the technology. We find where time and money are leaking, set up the fix, train your team and keep it running.</p></div>
<div className="services-grid">
<article className="service-card"><span className="svc-tag">AI assistants</span><h3>Customers answered in seconds</h3><p>An AI assistant replies your customers on WhatsApp, email, Instagram and your website, day and night. It answers questions, books appointments and passes serious buyers to your team.</p></article>
<article className="service-card"><span className="svc-tag">Workflow automation</span><h3>Routine work that runs itself</h3><p>We connect the apps you already use, so information moves on its own. No more copying, re-typing or forgetting to pass things on.</p></article>
<article className="service-card"><span className="svc-tag">CRM and sales systems</span><h3>Every customer and sale in one place</h3><p>Leads, deals, follow-ups and history in one system your team actually uses. A ready-made one like Zoho or HubSpot, or one we build around how you work.</p></article>
<article className="service-card"><span className="svc-tag">Invoices, payments and reports</span><h3>Know where your money is</h3><p>Invoices and payment reminders go out on time, payments are tracked, and your numbers land in your inbox every morning.</p></article>
<article className="service-card"><span className="svc-tag">AI integration</span><h3>AI inside the tools you already use</h3><p>AI that reads documents, sorts enquiries, drafts replies and spots what needs attention, plugged into your existing systems.</p></article>
<article className="service-card"><span className="svc-tag">Websites</span><h3>A website that brings in business</h3><p>A clear, fast website that turns visitors into enquiries and sends every one straight into your system.</p></article>
</div>
<div className="section-link"><Link to="/services" className="text-link">See what each package includes and costs <span aria-hidden="true">→</span></Link></div>
</section>

<section className="home-section" aria-labelledby="crm-video-title">
<div className="crm-video">
<div className="crm-video-player"><video controls playsInline preload="none" poster="/media/taskcircuit-crm-advert-poster.jpg" aria-label="Advert: a customer dashboard TaskCircuit built, shown on a phone"><source src="/media/taskcircuit-crm-advert.mp4" type="video/mp4" />Your browser can’t play this video.</video></div>
<div className="crm-video-copy"><div className="eyebrow">We use it ourselves</div><h2 id="crm-video-title">TaskCircuit runs on the same tools we sell.</h2><p>Our AI assistant answers our customers. Our CRM tracks every lead and payment. A weekly report, lead research and marketing drafts arrive without anyone pressing a button. We built it for ourselves first, so we know it works.</p><ul className="crm-video-points"><li>Every enquiry saved, nothing lost</li><li>A reminder before any customer is forgotten</li><li>Invoices and payment reminders sent for you</li><li>Works on your phone and laptop</li></ul><Link to="/contact" className="button">Book a free call <span aria-hidden="true">↗</span></Link></div>
</div>
</section>

<section className="home-section tight" aria-labelledby="steps-title">
<div className="home-section-heading"><div className="eyebrow">How it works</div><h2 id="steps-title">Three steps. No stress.</h2></div>
<div className="plain-steps">
<article><span>1</span><h3>Tell us what’s stressing you</h3><p>A free call. You explain how your business runs and where time, customers or money slip away. No tech talk.</p></article>
<article><span>2</span><h3>We set it up</h3><p>You get a clear price before we start. We build it in 1 to 4 weeks while you carry on with your business.</p></article>
<article><span>3</span><h3>You get your time back</h3><p>We train you and your staff, fix anything that comes up, and stay a WhatsApp message away.</p></article>
</div>
</section>

<section className="home-section" aria-labelledby="home-clients-title"><div className="home-section-heading"><div className="eyebrow">What clients say</div><h2 id="home-clients-title">Businesses we’ve helped.</h2></div><Testimonials compact />
<div className="case-teaser"><div><span className="pilot-badge">Case study</span><h3>Flourish Apparel: orders, customer chats and sales, all in one place</h3><p>How we connected a growing fashion brand’s orders, customer messages and sales tracking into one workflow.</p></div><Link to="/results#case-study" className="button button-coral">Read their story <span aria-hidden="true">→</span></Link></div>
</section>

<section className="cta-band" aria-labelledby="home-cta-title"><div className="cta-band-copy"><h2 id="home-cta-title">Ready for your business to run without you pushing every step?</h2><p>Book a free call. Tell us what’s stressing you, and we’ll tell you honestly if we can fix it. Packages start from ₦150,000.</p></div><Link to="/contact" className="button">Book a free call <span aria-hidden="true">↗</span></Link></section>

    </main>
  );
}
