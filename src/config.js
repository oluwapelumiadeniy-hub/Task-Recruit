// TaskCircuit settings. Change contact details, links and the sale here.

export const CONTACT = {
  n8nWebhook: "https://n8n-cy8n.srv2137077.hstgr.cloud/webhook/taskcircuit-enquiry",
  bookingUrl: "https://cal.com/taskcircuit-lhw1ii/automation-consultation",
  whatsappUrl: "https://wa.me/2349040150931",
  email: "contact@taskcircuit.net",
  linkedinUrl: "https://www.linkedin.com/company/taskcircuit/posts/?viewAsMember=true",
  instagramUrl: "https://www.instagram.com/taskcircuit_/",
};

export const FOUNDER = {
  email: "oluwapelumiadeniyi@taskcircuit.net",
  linkedinUrl: "https://www.linkedin.com/in/oluwapelumi-adeniyi-612560447/",
};

// Christmas offer. After this moment (Lagos time) the offer bar, sale prices and
// the Christmas logo switch off automatically.
export const SALE_END = new Date("2026-12-31T23:59:59+01:00");
export const isSaleActive = () => Date.now() <= SALE_END.getTime();

export const PACKAGE_NAMES = {
  starter: "Starter", growth: "Growth", custom: "Custom",
  workflow: "Workflow automation", assistant: "AI assistant", crm: "CRM and lead automation",
  invoicing: "Invoicing and reporting", integrations: "Custom AI integrations", care: "Support and care plan",
};

// Price list on the Services page. FOUNDING_OFFER shows the AI assistant New Year 2027 offer price;
// set it to false after the first 5 assistant clients.
export const FOUNDING_OFFER = true;
export const PRICE_LIST = [
  { key: "workflow", name: "Workflow automation", what: "Connect your apps so information moves on its own, for example form to sheet to team alert.", price: "From ₦100,000 per workflow" },
  { key: "assistant", name: "AI assistant", what: "24/7 replies to customers, lead capture and handoff to your team, like Ayo, our own assistant.", price: "From ₦250,000 setup + ₦35,000/month", founding: "From ₦120,000 setup + ₦20,000/month" },
  { key: "crm", name: "CRM and lead automation", what: "Capture new leads, keep customer records up to date and get follow-up reminders.", price: "From ₦150,000" },
  { key: "invoicing", name: "Invoicing and reporting", what: "Invoice reminders, payment tracking and reports that build themselves.", price: "From ₦120,000" },
  { key: "integrations", name: "Custom AI integrations", what: "Connect AI tools to the systems your business already uses.", price: "Quoted after audit" },
  { key: "care", name: "Support and care plan", what: "Optional monitoring, fixes and updates for any automation we build.", price: "From ₦20,000/month" },
];

// TaskCircuit's own cookie-free analytics (see ANALYTICS-SETUP.md).
// Nothing is sent unless the site is running on one of liveHosts.
export const ANALYTICS = {
  endpoint: "https://n8n-cy8n.srv2137077.hstgr.cloud/webhook/taskcircuit-analytics",
  liveHosts: ["taskcircuit.net", "www.taskcircuit.net"],
};
