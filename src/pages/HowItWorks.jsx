import { usePageMeta } from "../lib/usePageMeta";
import { Link } from "react-router-dom";

export default function HowItWorks() {
  usePageMeta("/how-it-works");
  return (
    <main id="main">

<section className="page-hero" aria-labelledby="process-title">
<div className="page-hero-copy"><div className="eyebrow">How it works</div><h1 id="process-title">From your problem to a working system, in 5 simple steps.</h1><p>No tech talk and no surprises. You know what we’ll set up, how long it takes and what it costs before we start.</p><div className="button-row"><Link to="/contact" className="button button-coral">Book a free call <span aria-hidden="true">→</span></Link><Link to="/services" className="button button-light">Explore services</Link></div></div>
<div className="page-hero-art" aria-label="Five steps from a free call to ongoing support"><div className="art-card"><div className="art-card-top"><span>Your project</span><span>5 steps</span></div><div className="art-row"><span className="art-dot filled" /><span>Free call</span><span className="art-meta">01</span></div><div className="art-row"><span className="art-dot filled" /><span>Plan and price</span><span className="art-meta">02</span></div><div className="art-row"><span className="art-dot" /><span>Build, train, support</span><span className="art-meta">03–05</span></div></div></div>
</section>
<section className="home-section" aria-label="TaskCircuit project steps"><div className="steps-grid steps-five">
<article className="step-card"><h2>Free call</h2><p>You tell us how your business runs. We find where time, customers or money are being lost.</p></article>
<article className="step-card"><h2>Plan and price</h2><p>We show you exactly what we’ll set up, how long it takes and what it costs. Nothing starts until you agree.</p></article>
<article className="step-card"><h2>We build it</h2><p>We connect your apps and set everything up. You carry on running your business.</p></article>
<article className="step-card"><h2>Test and train</h2><p>We test it on your real work, fix what needs fixing and show your staff how to use it.</p></article>
<article className="step-card"><h2>We stay with you</h2><p>We keep an eye on it, fix problems fast and make changes as your business grows.</p></article>
</div></section>
<section className="home-section tight" aria-labelledby="lead-example-title"><div className="home-section-heading"><div className="eyebrow">Before and after</div><h2 id="lead-example-title">What changes when a customer sends an enquiry.</h2><p>One example. Yours will be set up around how your business works.</p></div>
<div className="workflow-compare"><article className="workflow-card"><div className="workflow-label">Before · by hand</div><div className="flow-chain"><span className="flow-chip">Someone has to notice it</span><span className="flow-arrow">→</span><span className="flow-chip">Type a reply</span><span className="flow-arrow">→</span><span className="flow-chip">Remember to follow up</span></div><p className="workflow-footnote">If anyone is busy or forgets, the customer goes elsewhere.</p></article><article className="workflow-card after"><div className="workflow-label">After · with TaskCircuit</div><div className="flow-chain"><span className="flow-chip">Instant reply</span><span className="flow-arrow">→</span><span className="flow-chip">Saved in your CRM</span><span className="flow-arrow">→</span><span className="flow-chip">Team alerted</span><span className="flow-arrow">→</span><span className="flow-chip">Follow-up reminder</span></div><p className="workflow-footnote">Your team can step in and take over at any time.</p></article></div>
</section>
<section className="cta-band"><div className="cta-band-copy"><h2>Start with one problem.</h2><p>Tell us the job your team is tired of doing by hand. We’ll show you how it can run on its own.</p></div><Link to="/contact" className="button">Book a free call <span aria-hidden="true">↗</span></Link></section>

    </main>
  );
}
