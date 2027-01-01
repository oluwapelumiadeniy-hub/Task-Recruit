import { usePageMeta } from "../lib/usePageMeta";
import Dest from "../components/Dest";
import ContactPanel from "../components/ContactPanel";

export default function Contact() {
  usePageMeta("/contact");
  return (
    <main id="main">

<section className="page-hero" aria-labelledby="contact-title"><div className="page-hero-copy"><div className="eyebrow">Contact us</div><h1 id="contact-title">Tell us what’s slowing your business down.</h1><p>Send us a message about the job your team keeps doing by hand. We’ll tell you honestly how we can take it off your plate.</p><div className="button-row"><Dest kind="whatsapp" className="button button-coral">Message us on WhatsApp <span aria-hidden="true">→</span></Dest></div></div><div className="page-hero-art" aria-label="What happens on the free call"><div className="art-card"><div className="art-card-top"><span>Your free call</span><span>Start here</span></div><div className="art-row"><span className="art-dot filled" /><span>Tell us what’s stressing you</span></div><div className="art-row"><span className="art-dot" /><span>We suggest the first fix</span></div><div className="art-row"><span className="art-dot" /><span>You get a clear price and timeline</span></div></div></div></section>
<section className="home-section" aria-label="Contact options and inquiry form">
<ContactPanel />
</section>

    </main>
  );
}
