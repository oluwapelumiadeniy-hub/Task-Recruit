import Dest from "./Dest";
import LeadForm from "./LeadForm";

const Next = () => (
  <div className="cv-next">
    <h4>What happens next</h4>
    <ol>
      <li><b>1</b><span><strong>We reply within 24 hours</strong>On WhatsApp or email, whichever you prefer.</span></li>
      <li><b>2</b><span><strong>Free 30-minute call</strong>We look at the work that slows you down.</span></li>
      <li><b>3</b><span><strong>Your first-step plan</strong>A clear suggestion, price and timeline.</span></li>
    </ol>
  </div>
);

export default function ContactPanel() {
  return (
    <div className="cv1">
      <div className="cv1-panel">
        <span className="cv-eyebrow">Reach us your way</span>
        <h3>Let’s talk about your busywork.</h3>
        <Dest kind="booking" className="cv1-big"><span className="cv-ico">📅</span><span><strong>Book a free call</strong><small>30 minutes, no obligation</small></span><span className="cv-arrow">→</span></Dest>
        <div className="cv1-pair">
          <Dest kind="whatsapp" className="cv1-small"><span className="cv-ico">💬</span><strong>WhatsApp</strong><small>+234 904 015 0931</small></Dest>
          <Dest kind="email" className="cv1-small"><span className="cv-ico">✉️</span><strong>Email</strong><small>contact@taskcircuit.net</small></Dest>
        </div>
        <Next />
      </div>
      <LeadForm />
    </div>
  );
}

