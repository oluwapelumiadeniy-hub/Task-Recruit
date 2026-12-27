import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import Dest from "./Dest";
import { isSaleActive } from "../config";
import { startClickTracking, trackEvent } from "../lib/track";
import logo from "../assets/taskcircuit-logo.png";
import logoXmas from "../assets/taskcircuit-logo-xmas.png";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/results", label: "Results" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const FOOTER_LINKS = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/results", label: "Results" },
  { to: "/industries", label: "Industries" },
  { to: "/about", label: "About" },
  { to: "/faq", label: "FAQs" },
  { to: "/contact", label: "Contact" },
];

const YEAR = new Date().getFullYear();

const REVEAL_SELECTOR = [
  "main > section:not(.automation-hero)", ".page-hero", ".home-section-heading",
  ".pain-card", ".service-card", ".process-step", ".workflow-card", ".metric-card",
  ".roi-panel", ".tool-chip", ".industry-card", ".package-card", ".faq-list details",
  ".testimonial-panel", ".contact-options", ".lead-form", ".audit-form", ".about-panel",
  ".legal-card", ".step-card", ".info-card", ".team-card", ".plain-list-item", ".site-footer",
].join(",");

// Scroll-in animations, scroll position and focus handling on every page change.
function usePageEffects(pathname, hash) {
  useEffect(() => {
    let scrollTimer = 0;
    if (hash) {
      // Wait for the page to finish laying out, then jump to the section (e.g. /services#packages).
      scrollTimer = window.setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "instant" }), 60);
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) return () => window.clearTimeout(scrollTimer);
    document.body.classList.add("motion-ready");
    const raf = requestAnimationFrame(() => document.body.classList.add("page-entered"));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });
    document.querySelectorAll(REVEAL_SELECTOR).forEach((item) => {
      const index = [...item.parentElement.children].indexOf(item) % 5;
      item.classList.add("motion-reveal");
      item.style.setProperty("--motion-delay", `${index * 85}ms`);
      observer.observe(item);
    });
    return () => { window.clearTimeout(scrollTimer); cancelAnimationFrame(raf); observer.disconnect(); };
  }, [pathname, hash]);
}

export default function Layout() {
  const { pathname, hash } = useLocation();
  // The phone menu remembers which page it was opened on, so it closes itself on any page change.
  const [menuPath, setMenuPath] = useState(null);
  const menuOpen = menuPath === pathname;
  const setMenuOpen = (open) => setMenuPath(open ? pathname : null);
  const saleActive = isSaleActive();
  const isHome = pathname === "/";
  usePageEffects(pathname, hash);
  useEffect(() => startClickTracking(), []);
  useEffect(() => { trackEvent("page_view"); }, [pathname]);

  const footerNav = (
    <nav className="footer-links" aria-label="Footer navigation">
      {FOOTER_LINKS.filter((l) => l.to !== pathname).map((l) => <Link key={l.to} to={l.to}>{l.label}</Link>)}
    </nav>
  );
  const footerRest = (
    <>
      <div className="footer-social"><Dest kind="linkedin">LinkedIn</Dest><Dest kind="instagram">Instagram</Dest></div>
      <div className="footer-legal">
        <span className="footer-company">© {YEAR} TaskCircuit Limited · RC 10036730</span>
        <Dest kind="privacy">Privacy policy</Dest><Dest kind="terms">Terms</Dest>
      </div>
    </>
  );

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      {saleActive && (
        <div className="promo-bar">
          <Link to="/services#packages"><strong>Christmas offer:</strong> Starter automation from ₦80,000 <span className="promo-extra">(was ₦150,000)</span> until 31 December <span aria-hidden="true">→</span></Link>
        </div>
      )}
      <div className="wrap">
        <header className="site-header">
          <Link className="brand" to="/" aria-label="TaskCircuit home">
            <img className={`brand-logo${saleActive ? " is-xmas" : ""}`} src={saleActive ? logoXmas : logo} alt="" aria-hidden="true" />
          </Link>
          <button
            className="menu-toggle"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
          </button>
          <nav className={`main-nav${menuOpen ? " open" : ""}`} id="main-nav" aria-label="Main navigation">
            {NAV.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === "/"} onClick={() => setMenuOpen(false)}>{item.label}</NavLink>
            ))}
          </nav>
        </header>

        <Outlet />

        <footer className="site-footer">
          <Link className="footer-brand" to="/" aria-label="TaskCircuit home"><img className="footer-logo" src={logo} alt="" aria-hidden="true" /></Link>
          {isHome ? <div className="home-footer-right">{footerNav}{footerRest}</div> : <>{footerNav}{footerRest}</>}
        </footer>
      </div>
      <Dest kind="whatsapp" className="sticky-contact"><span aria-hidden="true">◉</span> WhatsApp us</Dest>
    </>
  );
}
