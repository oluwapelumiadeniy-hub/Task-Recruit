import { usePageMeta } from "../lib/usePageMeta";
import { Link } from "react-router-dom";
import AuditQuiz from "../components/AuditQuiz";
import { isSaleActive } from "../config";

export default function Faq() {
  usePageMeta("/faq");
  const saleActive = isSaleActive();
  return (
    <main id="main">

<section className="page-hero" aria-labelledby="faq-title"><div className="page-hero-copy"><div className="eyebrow">Frequently asked questions</div><h1 id="faq-title">Clear answers before we start.</h1><p>Every business is different. Here is what to expect when you explore automation with TaskCircuit.</p><div className="button-row"><Link to="/contact" className="button button-coral">Ask us a question <span aria-hidden="true">→</span></Link></div></div><div className="page-hero-art" aria-label="Frequently asked questions"><div className="art-card"><div className="art-card-top"><span>Before we begin</span><span>✓</span></div><div className="art-row"><span className="art-dot filled" /><span>Agree on the work</span></div><div className="art-row"><span className="art-dot filled" /><span>Agree on the price</span></div><div className="art-row"><span className="art-dot" /><span>Agree on support</span></div></div></div></section>
<section className="home-section"><div className="faq-list">
<details open><summary>How much does it cost?</summary><p>Our packages start from ₦150,000 for Starter, ₦400,000 for Growth and ₦1,200,000 for Scale, with optional support from ₦20,000 a month.{saleActive && (<span> Until 31 December, everything is 20% off: Starter from ₦120,000, Growth from ₦320,000 and Scale from ₦960,000.</span>)} Running costs like WhatsApp messages, AI usage, hosting and CRM licences are separate. The final price depends on the process, the tools involved, and the support you need. We’ll review the work, agree on the scope, and share the price before building anything.</p></details>
<details><summary>How long does a project take?</summary><p>We’ll give you a timeline after the audit. It depends on how many steps and tools are involved and how quickly we can test with your team.</p></details>
<details><summary>How do you handle our data?</summary><p>Before work begins, we agree which data the workflow needs, which tools it can access, and where a person should review its actions. We’ll explain the specific setup for your project before you decide.</p></details>
<details><summary>What happens after launch?</summary><p>We test the automation with your team and agree what support or changes are needed after it goes live. Support is discussed as part of the project scope.</p></details>
<details><summary>Is the automation audit free?</summary><p>Yes. The initial automation audit is free. It helps us understand the repeated work and suggest a useful place to start.</p></details>
<details><summary>Can you work with tools we already use?</summary><p>Often, yes. We check whether your tools can connect and whether the connection fits your process before recommending a build.</p></details>
</div></section>
<section className="home-section tight" aria-labelledby="start-title"><div className="home-section-heading"><div className="eyebrow">Not sure where to start?</div><h2 id="start-title">Get a quick suggestion.</h2><p>Pick what takes your team the most time and we’ll suggest a useful first step.</p></div><AuditQuiz /></section>
<section className="cta-band"><div className="cta-band-copy"><h2>Still have a question?</h2><p>Tell us what you want to automate and we’ll talk it through.</p></div><Link to="/contact" className="button">Contact TaskCircuit <span aria-hidden="true">↗</span></Link></section>

    </main>
  );
}
