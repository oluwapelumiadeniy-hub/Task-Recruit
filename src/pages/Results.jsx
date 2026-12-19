import { usePageMeta } from "../lib/usePageMeta";
import { Link } from "react-router-dom";
import Testimonials from "../components/Testimonials";
import RoiCalculator from "../components/RoiCalculator";

export default function Results() {
  usePageMeta("/results");
  return (
    <main id="main">

<section className="page-hero" aria-labelledby="results-title">
<div className="page-hero-copy"><div className="eyebrow">Results</div><h1 id="results-title">Measure the time your team gets back.</h1><p>We compare the process before and after launch, so you can see what changed in hours, reply times, and follow-ups.</p><div className="button-row"><Link to="/contact" className="button button-coral">Plan a pilot <span aria-hidden="true">→</span></Link><Link to="/faq" className="button button-light">Read common questions</Link></div></div>
<div className="page-hero-art" aria-label="Illustration showing progress measures"><div className="art-card"><div className="art-card-top"><span>What we compare</span><span>Before / after</span></div><div className="art-row"><span className="art-dot filled" /><span>Time spent on the task</span></div><div className="art-row"><span className="art-dot" /><span>Time to first reply</span></div><div className="art-row"><span className="art-dot" /><span>Follow-ups completed</span></div></div></div>
</section>
<section className="home-section" aria-labelledby="measures-title"><div className="home-section-heading"><div className="eyebrow">What we measure</div><h2 id="measures-title">Start with a baseline. Check again after launch.</h2><p>We agree on the measures with you before work begins. We don’t publish made-up savings or customer results.</p></div>
<div className="results-layout"><div className="measure-panel"><h3>Simple measures that matter</h3><p>Each project uses the measures that fit that process.</p><div className="metric-list"><div className="metric-card"><strong>Hours saved</strong><span>Time spent before and after.</span></div><div className="metric-card"><strong>Reply speed</strong><span>Time from a new request to first reply.</span></div><div className="metric-card"><strong>Follow-ups</strong><span>Whether the next step happens on time.</span></div></div></div>
<div className="pilot-panel"><span className="pilot-badge">Illustrative pilot example</span><h3>Lead follow-up</h3><p>Sample measurement plan, not a customer case study.</p><ul className="pilot-points"><li>Record current reply time and staff steps.</li><li>Connect the reply, customer record, and reminder.</li><li>Compare time spent and missed follow-ups after launch.</li></ul></div>
</div>
</section>
<section className="home-section tight" aria-labelledby="roi-title"><div className="home-section-heading"><div className="eyebrow">Quick estimate</div><h2 id="roi-title">What could saved time be worth?</h2><p>Enter your own estimate. This calculator uses your inputs and does not predict guaranteed savings.</p></div>
<RoiCalculator />
</section>
<section className="home-section tight" id="case-study" aria-labelledby="case-title"><div className="home-section-heading"><div className="eyebrow">Case study</div><h2 id="case-title">Flourish Apparel</h2><p>A growing fashion brand that wanted daily admin to take less of the team’s time.</p></div>
<div className="case-grid">
<article className="case-step"><span className="case-num">The need</span><h3>Simpler day-to-day operations</h3><p>Flourish Apparel needed an easier way to manage orders, keep up with customer messages and track sales as the business grew.</p></article>
<article className="case-step"><span className="case-num">What we did</span><h3>Learned the process first</h3><p>We took time to understand how the team already handled orders and customers before suggesting any change.</p></article>
<article className="case-step"><span className="case-num">What we built</span><h3>One connected workflow</h3><p>A workflow designed to simplify order management, customer communication and sales tracking.</p></article>
</div>
<blockquote className="case-quote"><p>“We appreciate your effort in understanding our needs and developing a workflow designed to simplify order management, customer communication and sales tracking.”</p><footer><strong>Abiola Adeleke</strong>, Founder, Flourish Apparel</footer></blockquote>
</section>
<section className="home-section" aria-labelledby="stories-title"><div className="home-section-heading"><div className="eyebrow">Client feedback</div><h2 id="stories-title">What working together looks like.</h2><p>Hear from clients about their experience working with TaskCircuit.</p></div><Testimonials /></section>
<section className="cta-band"><div className="cta-band-copy"><h2>Want to measure a process in your business?</h2><p>We’ll help you choose a useful starting point and agree what success looks like.</p></div><Link to="/contact" className="button">Book a free audit <span aria-hidden="true">↗</span></Link></section>

    </main>
  );
}
