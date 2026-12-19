// TaskCircuit's own cookie-free analytics.
// Sends anonymous page views and key clicks to an n8n webhook, which saves them in Google Sheets.
// No cookies, no names, no contact details. A random visit ID is kept only for this browser tab session.
import { ANALYTICS } from "../config";

const enabled = typeof window !== "undefined"
  && ANALYTICS.liveHosts.includes(window.location.hostname)
  && !navigator.webdriver;

function getVisitId() {
  try {
    let id = sessionStorage.getItem("tc_visit");
    if (!id) {
      id = Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
      sessionStorage.setItem("tc_visit", id);
    }
    return id;
  } catch {
    return "no-storage";
  }
}

// Where the visitor came from, captured once on arrival.
const arrival = (() => {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  let referrer = "";
  try {
    const host = new URL(document.referrer).hostname;
    referrer = ANALYTICS.liveHosts.includes(host) ? "" : host;
  } catch {
    referrer = "";
  }
  const width = window.innerWidth;
  return {
    referrer,
    utm_source: params.get("utm_source") || "",
    utm_medium: params.get("utm_medium") || "",
    utm_campaign: params.get("utm_campaign") || "",
    device: width < 768 ? "mobile" : width < 1100 ? "tablet" : "desktop",
  };
})();

export function trackEvent(event, extra = {}) {
  if (!enabled) return;
  const body = {
    event,
    page: window.location.pathname || "/",
    ...arrival,
    language: navigator.language || "",
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "",
    visit_id: getVisitId(),
    label: "",
    package: "",
    ...extra,
  };
  try {
    fetch(ANALYTICS.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      keepalive: true,
    }).catch(() => {});
  } catch {
    /* analytics must never break the page */
  }
}

// Records clicks on the links that matter (WhatsApp, booking, email, packages, offer bar, socials).
export function startClickTracking() {
  if (!enabled) return () => {};
  const onClick = (e) => {
    const link = e.target.closest("a");
    if (!link) return;
    const href = link.getAttribute("href") || "";
    const label = (link.textContent || "").trim().replace(/\s+/g, " ").slice(0, 60);
    const pkg = (href.match(/[?&]package=(\w+)/) || [])[1] || "";
    if (link.closest(".promo-bar")) trackEvent("offer_click", { label });
    else if (href.includes("wa.me")) trackEvent("whatsapp_click", { label });
    else if (href.includes("cal.com")) trackEvent("booking_click", { label });
    else if (href.startsWith("mailto:")) trackEvent("email_click", { label });
    else if (pkg) trackEvent("package_click", { label, package: pkg });
    else if (/instagram\.com|linkedin\.com/.test(href)) trackEvent("social_click", { label });
  };
  document.addEventListener("click", onClick, { capture: true });
  return () => document.removeEventListener("click", onClick, { capture: true });
}
