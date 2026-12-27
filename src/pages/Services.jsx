import { usePageMeta } from "../lib/usePageMeta";
import { Link } from "react-router-dom";
import { isSaleActive } from "../config";

const naira = (n) => "₦" + n.toLocaleString("en-NG");
function Price({ full, sale, prefix = "From " }) {
  if (!sale) return <>{prefix}{naira(full)}</>;
  return <>{prefix}{naira(full * 0.8)} <s aria-label={`was ${naira(full)}`}>{naira(full)}</s></>;
}

export default function Services() {
  usePageMeta("/services");
  const saleActive = isSaleActive();
  return (
    <main id="main">

<section className="page-hero" aria-labelledby="services-title">
<div className="page-hero-copy"><div className="eyebrow">Services</div><h1 id="services-title">Let the tools handle the repeat work.</h1><p>We connect your business apps and add practical AI where it helps. You keep control of the work that needs a person.</p><div className="button-row"><Link to="/contact" className="button button-coral">Discuss your process <span aria-hidden="true">→</span></Link><Link to="/how-it-works" className="button button-light">How we work</Link></div></div>
<div className="page-hero-art" aria-label="Illustration of a connected business process"><div className="art-card"><div className="art-card-top"><span>Lead follow-up</span><span>Example</span></div><div className="art-row"><span className="art-dot filled" /><span>New enquiry received</span></div><div className="art-row"><span className="art-dot filled" /><span>Reply sent</span></div><div className="art-row"><span className="art-dot" /><span>Follow-up reminder set</span></div></div></div>
</section>
<section className="pain-band" aria-label="Common business slowdowns"><div className="pain-intro"><div className="eyebrow">Sound familiar?</div><h2>Too much work done by hand?</h2></div><div className="pain-card">Chasing leads manually?</div><div className="pain-card">Copy-pasting between apps?</div><div className="pain-card">Slow replies to customers?</div></section>
<section className="home-section tight" id="packages" aria-labelledby="packages-title"><div className="home-section-heading"><div className="eyebrow">Packages</div><h2 id="packages-title">Start with the size of problem you have.</h2><p>Every package starts with a free consultation. We confirm the exact scope and price with you before any work begins.</p></div><div className="packages-grid">
<article className="package-card"><h3>Starter</h3><div className="package-price"><Price full={150000} sale={saleActive} /></div>{saleActive && (<p className="package-sale">20% off until 31 December</p>)}<p>For one repeated task you want off your plate.</p><ul className="package-include"><li>One automation, like enquiries into a sheet or CRM with a team alert, or automatic payment reminders</li><li>Or a simple WhatsApp auto-reply for common questions</li><li>Connects up to 3 tools you already use</li><li>Ready in 1–2 weeks, with 14 days of free fixes</li></ul><Link className="button button-coral" to="/contact?package=starter">Book a consultation</Link></article>
<article className="package-card featured"><h3>Growth</h3><div className="package-price"><Price full={400000} sale={saleActive} /></div>{saleActive && (<p className="package-sale">20% off until 31 December</p>)}<p>For businesses getting lots of enquiries on WhatsApp and online. Choose one route:</p><div className="package-route"><h4>AI WhatsApp receptionist <span className="route-price"><Price full={650000} sale={saleActive} /></span></h4><ul className="package-include"><li>Answers questions, qualifies leads and books calls</li><li>Up to 3 automations, like follow-ups, reminders and invoices</li><li>A simple lead tracker for every enquiry</li></ul></div><div className="package-route"><h4>Ready-made CRM setup (Zoho, HubSpot, Pipedrive) <span className="route-price"><Price full={400000} sale={saleActive} /></span></h4><ul className="package-include"><li>Pipeline, fields and user roles set up to match how you sell</li><li>Your contacts imported, with forms, email and WhatsApp connected</li><li>Up to 3 automations and up to 10 users</li></ul></div><ul className="package-include"><li>Ready in 2–4 weeks, with 30 days of support and team training</li></ul><Link className="button button-coral" to="/contact?package=growth">Book a consultation</Link></article>
<article className="package-card"><h3>Scale</h3><div className="package-price"><Price full={1200000} sale={saleActive} /></div>{saleActive && (<p className="package-sale">20% off until 31 December</p>)}<p>For teams that want one system to run sales and customers.</p><div className="package-route"><h4>Full Zoho or HubSpot setup across departments <span className="route-price"><Price full={1200000} sale={saleActive} /></span></h4></div><div className="package-route"><h4>Custom CRM or dashboard built around how you work <span className="route-price"><Price full={2000000} sale={saleActive} /></span></h4></div><ul className="package-include"><li>AI agents for lead follow-up, sorting enquiries and drafting replies</li><li>WhatsApp assistant, invoices, payment reminders, calendar and reports</li><li>Data moved from your old system, plus connections to accounting and Paystack</li><li>Team logins, so each person sees what they need</li><li>Ready in 6–8 weeks, with 60 days of support</li></ul><Link className="button button-coral" to="/contact?package=scale">Book a consultation</Link></article>
</div>
<div className="care-plan"><div><span className="eyebrow">Optional</span><h3>Monthly support plan</h3><p>Monitoring, fixes and small changes every month, so everything keeps running.{saleActive && " 20% off when you sign up before 31 December."}</p></div><ul><li><b><Price full={20000} sale={saleActive} prefix="" /></b><span>/month for Starter</span></li><li><b><Price full={50000} sale={saleActive} prefix="" /></b><span>/month for Growth</span></li><li><b><Price full={100000} sale={saleActive} /></b><span>/month for Scale</span></li></ul><Link className="button button-light" to="/contact?package=care">Ask about support</Link></div>
<p className="package-note">{saleActive && (<span>Christmas offer: 20% off every package and support plan until 31 December. </span>)}Running costs such as WhatsApp messages, AI usage and hosting are billed at cost. CRM licence fees (Zoho, HubSpot and others) are paid by you directly to the provider.</p></section>
<section className="home-section" aria-labelledby="service-list-title">
<div className="home-section-heading"><div className="eyebrow">What we can build</div><h2 id="service-list-title">Useful automation for everyday business.</h2><p>We start with the process that is taking up time, then choose the tools and level of automation that fit.</p></div>
<div className="services-grid">
<article className="service-card"><div className="service-icon" aria-hidden="true">↗</div><h3>Workflow automation</h3><p>Connect apps so information moves between them without repeated copying and checking.</p></article>
<article className="service-card"><div className="service-icon" aria-hidden="true">✳</div><h3>AI chatbots and assistants</h3><p>Help answer common questions, prepare replies, and support routine work.</p></article>
<article className="service-card"><div className="service-icon" aria-hidden="true">◎</div><h3>CRM and lead automation</h3><p>Capture new leads, update customer records, and remind your team to follow up.</p></article>
<article className="service-card"><div className="service-icon" aria-hidden="true">₦</div><h3>Invoicing and reporting</h3><p>Reduce manual steps when collecting details for invoices and regular reports.</p></article>
<article className="service-card"><div className="service-icon" aria-hidden="true">⌘</div><h3>Custom AI integrations</h3><p>Connect AI tools to the systems your business already uses.</p></article>
</div>
<div className="tools-inline"><span className="tools-inline-label">Works with tools you already use</span><div className="tools-grid"><span className="tool-chip">n8n</span><span className="tool-chip">Zapier</span><span className="tool-chip">Make</span><span className="tool-chip">WhatsApp</span><span className="tool-chip">Google Workspace</span><span className="tool-chip">Slack</span><span className="tool-chip">Notion</span><span className="tool-chip">Airtable</span><span className="tool-chip">Instagram</span><span className="tool-chip">Gmail</span><span className="tool-chip">HubSpot</span><span className="tool-chip">Paystack</span><span className="tool-chip">AI models</span></div></div>
<div className="section-link"><Link to="/industries" className="text-link">See examples for your industry <span aria-hidden="true">→</span></Link></div>
</section>
<section className="cta-band"><div className="cta-band-copy"><h2>Not sure what to automate?</h2><p>Start with a free review of the work that takes up your team’s time.</p></div><Link to="/contact" className="button">Book a free audit <span aria-hidden="true">↗</span></Link></section>

    </main>
  );
}
