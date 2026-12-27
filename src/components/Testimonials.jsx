import { useCallback, useEffect, useRef, useState } from "react";

const TESTIMONIALS = [
  {
    label: "Flourish Apparel · client testimonial",
    short: "Flourish Apparel",
    paragraphs: [
      "Thank you for helping Flourish Apparel streamline its business operations through AI automation. We appreciate your effort in understanding our needs and developing a workflow designed to simplify order management, customer communication and sales tracking.",
      "Your professionalism and commitment to providing practical solutions are truly appreciated. We look forward to greater efficiency as we continue to grow.",
      "Thank you for being part of our growth journey.",
    ],
    excerpt: "We appreciate your effort in understanding our needs and developing a workflow designed to simplify order management, customer communication and sales tracking.",
    name: "Abiola Adeleke",
    role: "Founder, Flourish Apparel",
  },
  {
    label: "PropertyFlow · client testimonial",
    short: "PropertyFlow",
    paragraphs: [
      "TaskCircuit took time to understand our needs as a real estate firm and completed the work we agreed on. We were pleased with the team’s professionalism and the final result.",
    ],
    name: "PropertyFlow Management",
  },
];

const INTERVAL = 6000;

export default function Testimonials({ compact = false }) {
  const rootRef = useRef(null);
  const [active, setActive] = useState(0);
  const [rotating, setRotating] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [paused, setPaused] = useState({ pointer: false, focus: false });
  const [inView, setInView] = useState(!("IntersectionObserver" in window));
  const [pageVisible, setPageVisible] = useState(!document.hidden);

  const show = useCallback((index) => setActive((index + TESTIMONIALS.length) % TESTIMONIALS.length), []);

  useEffect(() => {
    if (!("IntersectionObserver" in window) || !rootRef.current) return undefined;
    const observer = new IntersectionObserver((entries) => setInView(entries.some((e) => e.isIntersecting)), { threshold: 0.15 });
    observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (!rotating || paused.pointer || paused.focus || !inView || !pageVisible) return undefined;
    const timer = window.setTimeout(() => show(active + 1), INTERVAL);
    return () => window.clearTimeout(timer);
  }, [active, rotating, paused, inView, pageVisible, show]);

  return (
    <div
      ref={rootRef}
      className="testimonial-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Client feedback"
      aria-live="off"
      onPointerEnter={() => setPaused((p) => ({ ...p, pointer: true }))}
      onPointerLeave={() => setPaused((p) => ({ ...p, pointer: false }))}
      onFocus={() => setPaused((p) => ({ ...p, focus: true }))}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setPaused((p) => ({ ...p, focus: false })); }}
    >
      <div className="testimonial-stage is-ready">
        {TESTIMONIALS.map((t, i) => (
          <article
            key={t.short}
            className={`testimonial-slide${i === active ? " is-active" : ""}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${TESTIMONIALS.length}`}
            aria-hidden={i !== active}
            inert={i !== active ? true : undefined}
          >
            <div className="testimonial-panel testimonial-panel-client">
              <div className="eyebrow">{t.label}</div>
              <blockquote>{compact && t.excerpt ? <p>“{t.excerpt}”</p> : t.paragraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}</blockquote>
              <div className="testimonial-attribution"><strong>{t.name}</strong>{t.role && <span>{t.role}</span>}</div>
            </div>
          </article>
        ))}
      </div>
      <div className="testimonial-controls">
        <button className="testimonial-arrow" type="button" aria-label="Previous testimonial" onClick={() => show(active - 1)}>←</button>
        <div className="testimonial-dots" role="group" aria-label="Choose a testimonial">
          {TESTIMONIALS.map((t, i) => (
            <button key={t.short} className={i === active ? "is-active" : ""} type="button" aria-label={`Show ${t.short} testimonial`} aria-pressed={i === active} onClick={() => show(i)} />
          ))}
        </div>
        <button
          className="testimonial-toggle"
          type="button"
          aria-label={rotating ? "Pause automatic rotation" : "Start automatic rotation"}
          aria-pressed={!rotating}
          onClick={() => setRotating((r) => !r)}
        >
          {rotating ? "Pause" : "Play"}
        </button>
        <button className="testimonial-arrow" type="button" aria-label="Next testimonial" onClick={() => show(active + 1)}>→</button>
      </div>
    </div>
  );
}
