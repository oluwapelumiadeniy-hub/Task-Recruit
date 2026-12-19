import { usePageMeta } from "../lib/usePageMeta";
import Dest from "../components/Dest";
import LeadForm from "../components/LeadForm";
import AuditQuiz from "../components/AuditQuiz";

export default function Contact() {
  usePageMeta("/contact");
  return (
    <main id="main">

<section className="page-hero" aria-labelledby="contact-title"><div className="page-hero-copy"><div className="eyebrow">Free automation audit</div><h1 id="contact-title">Tell us what slows your team down.</h1><p>Share a repeated task or process. We’ll help you decide where automation could make work easier.</p><div className="button-row"><Dest kind="whatsapp" className="button button-coral">Message us on WhatsApp <span aria-hidden="true">→</span></Dest></div></div><div className="page-hero-art" aria-label="A free automation audit"><div className="art-card"><div className="art-card-top"><span>Free automation audit</span><span>Start here</span></div><div className="art-row"><span className="art-dot filled" /><span>Find repeated work</span></div><div className="art-row"><span className="art-dot" /><span>Choose a useful first step</span></div><div className="art-row"><span className="art-dot" /><span>Discuss tools and timing</span></div></div></div></section>
<section className="home-section" aria-label="Contact options and inquiry form">
<div className="contact-layout">
<div className="contact-options"><h3>Reach us your way</h3><p>Book a consultation or choose WhatsApp, email, or the enquiry form. Any package you selected will be included.</p>
<Dest kind="booking" className="contact-placeholder"><span><b>↗</b> Book a consultation</span><span>Free 30-minute call</span></Dest>
<Dest kind="whatsapp" className="contact-placeholder"><span><b>◉</b> WhatsApp</span><span>+234 903 298 1092</span></Dest>
<Dest kind="email" className="contact-placeholder"><span><b>✉</b> Email</span><span>contact@taskcircuit.net</span></Dest>
<p className="contact-setup-note">Prefer a message? WhatsApp and email are available too.</p>
</div>
<LeadForm />
</div>
<AuditQuiz />
</section>

    </main>
  );
}
