import { usePageMeta } from "../lib/usePageMeta";
import { Link } from "react-router-dom";
import { isSaleActive } from "../config";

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
<section className="home-section tight" id="packages" aria-labelledby="packages-title"><div className="home-section-heading"><div className="eyebrow">Packages</div><h2 id="packages-title">Start with the size of problem you have.</h2><p>Choose a package to book a consultation. Prefer another way? WhatsApp, email, and the enquiry form are available too.</p></div><div className="packages-grid">
<article className="package-card"><h3>Starter</h3>{saleActive && (<div className="package-price">From ₦80,000 <s aria-label="was ₦100,000">₦100,000</s></div>)}{!saleActive && (<div className="package-price">From ₦100,000</div>)}{saleActive && (<p className="package-sale">Christmas offer, until 31 December</p>)}<p>For one repeated process you want to improve.</p><ul className="package-include"><li>Process review</li><li>One automation plan</li><li>Build and launch</li></ul><Link className="button button-coral" to="/contact?package=starter">Book a consultation</Link></article>
<article className="package-card featured"><h3>Growth</h3><div className="package-price muted">Quoted after audit</div><p>For a few connected processes across your business.</p><ul className="package-include"><li>Process review</li><li>Connected automations</li><li>Launch and support plan</li></ul><Link className="button button-coral" to="/contact?package=growth">Book a consultation</Link></article>
<article className="package-card"><h3>Custom</h3><div className="package-price muted">Quoted after audit</div><p>For a tailored setup across tools or teams.</p><ul className="package-include"><li>Plan built around your needs</li><li>Custom AI connections</li><li>Support options</li></ul><Link className="button button-coral" to="/contact?package=custom">Book a consultation</Link></article>
</div><p className="package-note">Projects usually start from ₦100,000.{saleActive && (<span> Until 31 December, the Starter package is 20% off, from ₦80,000.</span>)} We confirm the exact scope and price with you before any work begins.</p></section>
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
