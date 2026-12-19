import { usePageMeta } from "../lib/usePageMeta";
import { Link } from "react-router-dom";
import FounderEmail from "../components/FounderEmail";

export default function About() {
  usePageMeta("/about");
  return (
    <main id="main">

<section className="page-hero" aria-labelledby="about-title">
<div className="page-hero-copy"><div className="eyebrow">About TaskCircuit</div><h1 id="about-title">Make business work easier, one process at a time.</h1><p>TaskCircuit helps growing businesses spend less time on repeated admin and more time serving customers and building the business.</p><div className="button-row"><Link to="/contact" className="button button-coral">Meet with us <span aria-hidden="true">→</span></Link><Link to="/services" className="button button-light">Explore our services</Link></div></div>
<div className="page-hero-art" aria-label="TaskCircuit brand mark"><div className="about-mark about-hero-mark" aria-hidden="true"><span /></div></div>
</section>
<section className="home-section" aria-labelledby="story-title"><div className="home-section-heading"><div className="eyebrow">Our story</div><h2 id="story-title">Built around real business work.</h2><p>TaskCircuit started with a simple idea: automation should fit the way a business already works, not create another complicated system to manage.</p></div><div className="card-grid"><article className="info-card"><div className="card-icon" aria-hidden="true">01</div><h3>Understand first</h3><p>We learn the steps, tools, and people involved before suggesting a change.</p></article><article className="info-card"><div className="card-icon" aria-hidden="true">02</div><h3>Keep it practical</h3><p>We focus on useful improvements that reduce repeated work and fit your setup.</p></article><article className="info-card"><div className="card-icon" aria-hidden="true">03</div><h3>Keep people in control</h3><p>We agree where automation can act and where a person should review or decide.</p></article></div></section>
<section className="home-section tight" aria-labelledby="founder-title"><div className="founder-card">
<div className="founder-photo"><img src="/assets/founder.webp" width="760" height="1013" alt="Oluwapelumi Isaac Adeniyi, Founder and CEO of TaskCircuit" /></div>
<div className="founder-copy"><div className="eyebrow">Meet the founder</div><h2 id="founder-title">Oluwapelumi Isaac Adeniyi</h2><p className="founder-role">Founder & CEO, TaskCircuit</p><p>I started TaskCircuit after seeing the same problem again and again: businesses lose hours every week to repetitive tasks that technology could handle better.</p><p>I believe business owners should spend less time managing operations and more time growing. TaskCircuit exists to make that possible. We simplify operations, automate workflows and help teams work smarter.</p><p>My vision is to make intelligent automation practical and affordable for businesses of every size, so they can grow faster and work lighter.</p><FounderEmail />
<div className="button-row founder-links"><a className="button button-light" href="https://www.linkedin.com/in/oluwapelumi-adeniyi-612560447/" target="_blank" rel="noopener noreferrer" aria-label="Oluwapelumi Isaac Adeniyi on LinkedIn">Connect on LinkedIn</a></div></div>
</div></section>
<section className="home-section tight" aria-labelledby="approach-title"><div className="about-panel"><div className="approach-visual" role="img" aria-label="Our approach: understand your process, connect the tools you already use, and improve the workflow with your team."><div className="approach-visual-label">A practical path to lighter work</div><div className="approach-track"><div className="approach-step"><span className="approach-dot">01</span><strong>Understand</strong><small>Your process</small></div><div className="approach-step"><span className="approach-dot">02</span><strong>Connect</strong><small>Your tools</small></div><div className="approach-step"><span className="approach-dot">03</span><strong>Improve</strong><small>Together</small></div></div><div className="approach-foot"><span className="approach-status" aria-hidden="true" />People stay in control</div></div><div className="about-copy"><div className="eyebrow">Our approach</div><h2 id="approach-title">Practical automation, built around your process.</h2><p>We learn how your team handles work today, then design and build a workflow around the tools you already use.</p><p>We test it with you, agree where people stay in control, and refine it as your needs change.</p><span className="about-pill">Your process · Your tools · Your team in control</span></div></div></section>
<section className="cta-band"><div className="cta-band-copy"><h2>Tell us where work gets stuck.</h2><p>We’ll help you decide whether automation is a good fit.</p></div><Link to="/contact" className="button">Book a free audit <span aria-hidden="true">↗</span></Link></section>

    </main>
  );
}
