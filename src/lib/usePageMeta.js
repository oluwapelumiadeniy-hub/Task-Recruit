import { useEffect } from "react";
import pageMeta from "./pageMeta.json";

const SITE_URL = "https://taskcircuit.net";

function setMeta(selector, attr, value) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    const [, key, name] = selector.match(/\[(\w+(?::\w+)?)="([^"]+)"\]/) || [];
    if (key) el.setAttribute(key, name);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

// Sets the browser tab title, description, canonical link and body class for a page.
export function usePageMeta(route) {
  useEffect(() => {
    const meta = pageMeta[route];
    if (!meta) return;
    document.title = meta.title;
    setMeta('meta[name="description"]', "content", meta.description);
    setMeta('meta[property="og:title"]', "content", meta.title);
    setMeta('meta[property="og:description"]', "content", meta.description);
    setMeta('meta[property="og:url"]', "content", SITE_URL + route);
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = SITE_URL + route;
    document.body.className = meta.bodyClass || "";
  }, [route]);
}
