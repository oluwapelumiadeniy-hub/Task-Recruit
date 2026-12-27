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
  starter: "Starter", growth: "Growth", scale: "Scale", custom: "Scale",
  workflow: "Workflow automation", assistant: "AI assistant", crm: "CRM and lead automation",
  invoicing: "Invoicing and reporting", integrations: "Custom AI integrations", care: "Support and care plan",
};


// TaskCircuit's own cookie-free analytics (see ANALYTICS-SETUP.md).
// Nothing is sent unless the site is running on one of liveHosts.
export const ANALYTICS = {
  endpoint: "https://n8n-cy8n.srv2137077.hstgr.cloud/webhook/taskcircuit-analytics",
  liveHosts: ["taskcircuit.net", "www.taskcircuit.net"],
};
