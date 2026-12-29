import { usePageMeta } from "../lib/usePageMeta";
import { Link } from "react-router-dom";
import AuditQuiz from "../components/AuditQuiz";
import { isSaleActive } from "../config";

export default function Faq() {
  usePageMeta("/faq");
  const saleActive = isSaleActive();
  return (
    <main id="main">

<section className="page-hero" aria-labelledby="faq-title"><div className="page-hero-copy"><div className="eyebrow">Frequently asked questions</div><h1 id="faq-title">Straight answers before we start.</h1><p>The questions business owners ask us most, answered in plain words.</p><div className="button-row"><Link to="/contact" className="button button-coral">Ask us a question <span aria-hidden="true">→</span></Link></div></div><div className="page-hero-art" aria-label="Frequently asked questions"><div className="art-card"><div className="art-card-top"><span>Before we begin</span><span>✓</span></div><div className="art-row"><span className="art-dot filled" /><span>Agree on the work</span></div><div className="art-row"><span className="art-dot filled" /><span>Agree on the price</span></div><div className="art-row"><span className="art-dot" /><span>Agree on support</span></div></div></div></section>
<section className="home-section"><div className="faq-list">
<details open><summary>How much does it cost?</summary><p>Our packages start from ₦150,000 for Starter, ₦400,000 for Growth and ₦1,200,000 for Scale, with optional support from ₦20,000 a month.{saleActive && (<span> Until 31 December, everything is 20% off: Starter from ₦120,000, Growth from ₦320,000 and Scale from ₦960,000.</span>)} Running costs like WhatsApp messages, AI usage, hosting and CRM licences are separate. Your exact price depends on what you need set up. We agree on it with you before we start, so there are no surprises.</p></details>
<details><summary>How long does it take?</summary><p>Usually 1–2 weeks for Starter, 2–4 weeks for Growth and 6–8 weeks for Scale. We give you an exact timeline before we start.</p></details>
<details><summary>Do I need to understand technology?</summary><p>No. You tell us how your business runs and what’s stressing you. We set everything up, train you and your staff, and stay available if anything goes wrong.</p></details>
<details><summary>Is my business information safe?</summary><p>Before we start, we agree exactly what information the system needs, which apps it can access and who on your team can see what. We explain the setup in plain words before you decide.</p></details>
<details><summary>What happens after it’s set up?</summary><p>Every package comes with free support: 14 days for Starter, 30 days for Growth and 60 days for Scale. After that, you can join a monthly support plan from ₦20,000, so we keep it running and fix problems for you.</p></details>
<details><summary>Is the first call really free?</summary><p>Yes. The first call is free and there’s no pressure to buy. We listen, then tell you honestly what we’d fix first and what it would cost.</p></details>
<details><summary>Can you work with the apps we already use?</summary><p>Usually, yes. WhatsApp, Gmail, Google Sheets, Instagram, Paystack, Zoho, HubSpot and many more. We check that your apps can connect before we recommend anything.</p></details>
</div></section>
<section className="home-section tight" aria-labelledby="start-title"><div className="home-section-heading"><div className="eyebrow">Not sure where to start?</div><h2 id="start-title">Get a quick suggestion.</h2><p>Pick what takes up most of your team’s time and we’ll suggest where to start.</p></div><AuditQuiz /></section>
<section className="cta-band"><div className="cta-band-copy"><h2>Still have a question?</h2><p>Ask us anything. We’ll answer in plain words.</p></div><Link to="/contact" className="button">Contact TaskCircuit <span aria-hidden="true">↗</span></Link></section>

    </main>
  );
}
