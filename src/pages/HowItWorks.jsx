import { usePageMeta } from "../lib/usePageMeta";
import { Link } from "react-router-dom";

export default function HowItWorks() {
  usePageMeta("/how-it-works");
  return (
    <main id="main">

<section className="page-hero" aria-labelledby="process-title">
<div className="page-hero-copy"><div className="eyebrow">How it works</div><h1 id="process-title">A clear path from problem to working solution.</h1><p>We start by understanding the repeated work, then design, build, test, and support an automation that fits.</p><div className="button-row"><Link to="/contact" className="button button-coral">Book a free automation audit <span aria-hidden="true">→</span></Link><Link to="/services" className="button button-light">Explore services</Link></div></div>
<div className="page-hero-art" aria-label="Five steps from audit to support"><div className="art-card"><div className="art-card-top"><span>Your project</span><span>5 steps</span></div><div className="art-row"><span className="art-dot filled" /><span>Audit the process</span><span className="art-meta">01</span></div><div className="art-row"><span className="art-dot filled" /><span>Design the solution</span><span className="art-meta">02</span></div><div className="art-row"><span className="art-dot" /><span>Build, launch, support</span><span className="art-meta">03–05</span></div></div></div>
</section>
<section className="home-section" aria-label="TaskCircuit project steps"><div className="steps-grid steps-five">
<article className="step-card"><h2>Audit</h2><p>We map the repeated work, the tools it uses, and where time is being lost.</p></article>
<article className="step-card"><h2>Design</h2><p>We agree on a simple plan, what the automation will do, and where a person checks it.</p></article>
<article className="step-card"><h2>Build</h2><p>We connect the tools and set up the steps, messages, and checks.</p></article>
<article className="step-card"><h2>Launch</h2><p>We test the process with your team, make adjustments, then put it to work.</p></article>
<article className="step-card"><h2>Support</h2><p>We agree how to keep the automation working as your tools and needs change.</p></article>
</div></section>
<section className="home-section tight" aria-labelledby="lead-example-title"><div className="home-section-heading"><div className="eyebrow">Example workflow</div><h2 id="lead-example-title">From new lead to timely follow-up.</h2><p>Here is one possible setup. The exact tools and steps depend on your business.</p></div>
<div className="workflow-compare"><article className="workflow-card"><div className="workflow-label">Before · manual</div><div className="flow-chain"><span className="flow-chip">Check for a new lead</span><span className="flow-arrow">→</span><span className="flow-chip">Write a reply</span><span className="flow-arrow">→</span><span className="flow-chip">Remember to follow up</span></div><p className="workflow-footnote">Someone has to notice and complete each step.</p></article><article className="workflow-card after"><div className="workflow-label">After · example</div><div className="flow-chain"><span className="flow-chip">New lead</span><span className="flow-arrow">→</span><span className="flow-chip">Auto-reply on WhatsApp</span><span className="flow-arrow">→</span><span className="flow-chip">Added to CRM</span><span className="flow-arrow">→</span><span className="flow-chip">Follow-up reminder</span></div><p className="workflow-footnote">A person can review the reply or take over when needed.</p></article></div>
</section>
<section className="cta-band"><div className="cta-band-copy"><h2>Start with one process.</h2><p>Tell us which repeated task is taking up your team’s time.</p></div><Link to="/contact" className="button">Request a free audit <span aria-hidden="true">↗</span></Link></section>

    </main>
  );
}
