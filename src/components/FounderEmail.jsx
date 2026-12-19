import { useEffect, useRef, useState } from "react";
import { FOUNDER } from "../config";

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch { ok = false; }
    field.remove();
    return ok;
  }
}

export default function FounderEmail() {
  const [state, setState] = useState("idle");
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const [user, domain] = FOUNDER.email.split("@");

  const onCopy = async () => {
    const ok = await copyText(FOUNDER.email);
    setState(ok ? "copied" : "failed");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 2000);
  };

  return (
    <div className="founder-email">
      <a className="founder-email-link" href={`mailto:${FOUNDER.email}`}>
        <span className="founder-email-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="1.8" /><path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
        <span className="founder-email-text"><small>Email Oluwapelumi</small><strong>{user}<wbr />@{domain}</strong></span>
      </a>
      <button className={`founder-email-copy${state === "copied" ? " is-copied" : ""}`} type="button" aria-label="Copy email address" onClick={onCopy}>
        {state === "copied" ? "Copied ✓" : state === "failed" ? "Select it" : "Copy"}
      </button>
    </div>
  );
}
