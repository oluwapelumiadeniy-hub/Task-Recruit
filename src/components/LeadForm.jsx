import { useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CONTACT, PACKAGE_NAMES } from "../config";
import { trackEvent } from "../lib/track";

const EMPTY = { name: "", whatsapp: "", email: "", company: "", focus: "Following up with leads", message: "", website: "", agree: false };
const TERMS_VERSION = "2027-01-01";

// Enquiry form. Sends the details as JSON to the TaskCircuit n8n webhook.
export default function LeadForm() {
  const [params] = useSearchParams();
  const fromUrl = PACKAGE_NAMES[(params.get("package") || "").trim().toLowerCase()] || "";
  const [values, setValues] = useState({ ...EMPTY, package: fromUrl });
  const [status, setStatus] = useState({ text: "Your request will be sent to TaskCircuit.", kind: "" });
  const [sending, setSending] = useState(false);
  const whatsappRef = useRef(null);
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const agreeRef = useRef(null);

  const set = (field) => (event) => setValues((v) => ({ ...v, [field]: event.target.value }));
  const fail = (text, ref) => {
    setStatus({ text, kind: "error" });
    ref?.current?.focus();
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (values.website.trim()) {
      // Hidden spam trap was filled in: pretend it worked, send nothing.
      setValues({ ...EMPTY, package: "" });
      setStatus({ text: "Thanks. Your request has been sent.", kind: "success" });
      return;
    }
    const name = values.name.trim();
    const whatsapp = values.whatsapp.trim();
    const email = values.email.trim();
    if (!name) return fail("Please add your name.", nameRef);
    if (!email) return fail("Please add your email so we can reply.", emailRef);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return fail("Please check your email address. It doesn’t look complete.", emailRef);
    if (whatsapp && whatsapp.replace(/\D/g, "").length < 10) return fail("Please check the WhatsApp number. It looks too short.", whatsappRef);
    if (!values.agree) return fail("Please tick the box to agree to our Terms of Service and Privacy Notice.", agreeRef);

    setSending(true);
    setStatus({ text: "Sending your request…", kind: "" });
    const { website: _spamTrap, agree: _agree, ...rest } = values;
    const payload = { ...rest, name, email, whatsapp, source: fromUrl ? "packages-section" : "contact-page", terms_accepted: true, terms_version: TERMS_VERSION, terms_accepted_at: new Date().toISOString() };
    try {
      const response = await fetch(CONTACT.n8nWebhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error("The form could not be sent.");
      trackEvent("enquiry_sent", { package: payload.package || "" });
      setValues({ ...EMPTY, package: "" });
      setStatus({ text: "Thanks. Your request has been sent.", kind: "success" });
    } catch {
      setStatus({ text: "We couldn’t send that just now. Please try again later.", kind: "error" });
    } finally {
      setSending(false);
    }
  };

  return (
    <form className="lead-form" id="lead-form" onSubmit={onSubmit}>
      <h3>Send us an enquiry</h3>
      <p>Tell us what you’re interested in. Your name and email are required; a WhatsApp number helps us reply faster.</p>
      <div className="form-grid">
        <div className="field"><label htmlFor="lead-name">Your name <span className="req" aria-hidden="true">*</span></label><input ref={nameRef} id="lead-name" name="name" autoComplete="name" required aria-required="true" value={values.name} onChange={set("name")} /></div>
        <div className="field"><label htmlFor="lead-whatsapp">WhatsApp number <span className="optional">(optional)</span></label><input ref={whatsappRef} id="lead-whatsapp" name="whatsapp" type="tel" inputMode="tel" autoComplete="tel" placeholder="e.g. 0803 123 4567" value={values.whatsapp} onChange={set("whatsapp")} /></div>
        <div className="field"><label htmlFor="lead-email">Email <span className="req" aria-hidden="true">*</span></label><input ref={emailRef} id="lead-email" name="email" type="email" required aria-required="true" autoComplete="email" placeholder="you@business.com" value={values.email} onChange={set("email")} /></div>
        <div className="field"><label htmlFor="lead-company">Business name</label><input id="lead-company" name="company" autoComplete="organization" value={values.company} onChange={set("company")} /></div>
        <div className="field">
          <label htmlFor="lead-package">Package you’re asking about</label>
          <select id="lead-package" name="package" value={values.package} onChange={set("package")}>
            <option value="">I’m not sure yet</option>
            <option value="Starter">Starter</option>
            <option value="Growth">Growth</option>
            <option value="Scale">Scale</option>
            <option value="Ready-made CRM setup (Zoho, HubSpot)">Ready-made CRM setup (Zoho, HubSpot)</option>
            <option value="Workflow automation">Workflow automation</option>
            <option value="AI assistant">AI assistant</option>
            <option value="CRM and lead automation">CRM and lead automation</option>
            <option value="Invoicing and reporting">Invoicing and reporting</option>
            <option value="Custom AI integrations">Custom AI integrations</option>
            <option value="Support and care plan">Support and care plan</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="lead-focus">What takes the most time?</label>
          <select id="lead-focus" name="focus" value={values.focus} onChange={set("focus")}>
            <option>Following up with leads</option>
            <option>Answering customer questions</option>
            <option>Invoices or finance admin</option>
            <option>Reports and data entry</option>
            <option>Something else</option>
          </select>
        </div>
        <div className="field wide"><label htmlFor="lead-message">Anything else we should know?</label><textarea id="lead-message" name="message" placeholder="Tell us about the repeated work you want to make easier." value={values.message} onChange={set("message")} /></div>
        <div className="hp-field" aria-hidden="true"><label htmlFor="lead-website">Leave this empty</label><input id="lead-website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={set("website")} /></div>
      </div>
      <div className="form-agree">
        <input ref={agreeRef} id="lead-agree" name="agree" type="checkbox" required aria-required="true" checked={values.agree} onChange={(e) => setValues((v) => ({ ...v, agree: e.target.checked }))} />
        <label htmlFor="lead-agree">I agree to TaskCircuit’s <Link to="/terms" target="_blank" rel="noopener">Terms of Service</Link> and <Link to="/privacy" target="_blank" rel="noopener">Privacy Notice</Link>. <span className="req" aria-hidden="true">*</span></label>
      </div>
      <button className="button button-coral form-submit" type="submit" disabled={sending}>Send enquiry <span aria-hidden="true">→</span></button>
      <p className="form-privacy">We’ll only use your details to reply to your enquiry.</p>
      <p className={`form-status${status.kind ? ` ${status.kind}` : ""}`} id="lead-status" role="status">{status.text}</p>
    </form>
  );
}
