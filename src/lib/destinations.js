import { CONTACT } from "../config";

// A link to one of TaskCircuit's contact destinations (WhatsApp, booking, email, socials, legal pages).
// On the contact page, a chosen package (?package=starter) is added to the WhatsApp message,
// email subject and booking tracking.
export function destinationUrl(kind, selectedPackage = "") {
  if (kind === "booking") {
    const url = new URL(CONTACT.bookingUrl);
    const source = selectedPackage ? "packages-section" : "contact-page";
    url.searchParams.set("utm_source", "taskcircuit-website");
    url.searchParams.set("utm_medium", "website");
    url.searchParams.set("utm_campaign", "free-consultation");
    url.searchParams.set("utm_content", selectedPackage ? `${source}-${selectedPackage.toLowerCase()}` : source);
    return url.toString();
  }
  if (kind === "whatsapp") {
    if (!selectedPackage) return CONTACT.whatsappUrl;
    const url = new URL(CONTACT.whatsappUrl);
    url.searchParams.set("text", `Hi TaskCircuit, I’m interested in the ${selectedPackage} package. Please contact me to discuss it.`);
    return url.toString();
  }
  if (kind === "email") {
    if (!selectedPackage) return `mailto:${CONTACT.email}`;
    const subject = `TaskCircuit enquiry: ${selectedPackage} package`;
    const body = `Hello TaskCircuit,\n\nI’m interested in the ${selectedPackage} package. Please contact me to discuss it.`;
    return `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
  if (kind === "linkedin") return CONTACT.linkedinUrl;
  if (kind === "instagram") return CONTACT.instagramUrl;
  return "";
}

