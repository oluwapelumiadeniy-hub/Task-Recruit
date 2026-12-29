import { usePageMeta } from "../lib/usePageMeta";
import { Link } from "react-router-dom";
import RoiCalculator from "../components/RoiCalculator";

export default function Results() {
  usePageMeta("/results");
  return (
    <main id="main">

<section className="page-hero" aria-labelledby="results-title">
<div className="page-hero-copy"><div className="eyebrow">Results</div><h1 id="results-title">See the difference for yourself.</h1><p>Before we start, we note how long things take today. After the system is running, we check again, so you see what changed in hours, reply times and follow-ups.</p><div className="button-row"><Link to="/contact" className="button button-coral">Book a free call <span aria-hidden="true">→</span></Link><Link to="/faq" className="button button-light">Read common questions</Link></div></div>
<div className="page-hero-art" aria-label="Illustration showing progress measures"><div className="art-card"><div className="art-card-top"><span>What we compare</span><span>Before / after</span></div><div className="art-row"><span className="art-dot filled" /><span>Time spent on the task</span></div><div className="art-row"><span className="art-dot" /><span>Time to first reply</span></div><div className="art-row"><span className="art-dot" /><span>Follow-ups completed</span></div></div></div>
</section>
<section className="home-section tight" aria-labelledby="roi-title"><div className="home-section-heading"><div className="eyebrow">Quick estimate</div><h2 id="roi-title">What is your team’s time worth?</h2><p>Put in your own numbers to see what the hours spent on routine work cost you. This is an estimate, not a promise.</p></div>
<RoiCalculator />
</section>
<section className="home-section tight" id="case-study" aria-labelledby="case-title"><div className="home-section-heading"><div className="eyebrow">Case study</div><h2 id="case-title">Flourish Apparel</h2><p>A growing fashion brand whose orders, customer messages and sales were taking up too much of the team’s day.</p></div>
<div className="case-grid">
<article className="case-step"><span className="case-num">The need</span><h3>Less juggling every day</h3><p>Flourish Apparel needed an easier way to manage orders, keep up with customer messages and track sales as the business grew.</p></article>
<article className="case-step"><span className="case-num">What we did</span><h3>Listened first</h3><p>We took time to understand how the team already handled orders and customers before suggesting any change.</p></article>
<article className="case-step"><span className="case-num">What we built</span><h3>One connected system</h3><p>A workflow that brings order management, customer messages and sales tracking together in one place.</p></article>
</div>
<blockquote className="case-quote"><p>“We appreciate your effort in understanding our needs and developing a workflow designed to simplify order management, customer communication and sales tracking.”</p><footer><strong>Abiola Adeleke</strong>, Founder, Flourish Apparel</footer></blockquote>
</section>
<section className="home-section tight" aria-labelledby="measures-title"><div className="home-section-heading"><div className="eyebrow">How we measure</div><h2 id="measures-title">We check before. We check after.</h2><p>We agree with you what to measure before we start. We don’t publish made-up savings or results.</p></div>
<div className="metric-row"><div className="metric-card"><strong>Hours saved</strong><span>How long the job takes your team, before and after.</span></div><div className="metric-card"><strong>Reply speed</strong><span>How fast a customer gets their first reply.</span></div><div className="metric-card"><strong>Follow-ups</strong><span>Whether every customer gets followed up on time.</span></div></div>
</section>
<section className="cta-band"><div className="cta-band-copy"><h2>Want to see what could change in your business?</h2><p>Book a free call. We’ll pick one problem to start with and agree what success looks like.</p></div><Link to="/contact" className="button">Book a free call <span aria-hidden="true">↗</span></Link></section>

    </main>
  );
}
