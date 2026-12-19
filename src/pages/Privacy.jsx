import { usePageMeta } from "../lib/usePageMeta";

export default function Privacy() {
  usePageMeta("/privacy");
  return (
    <main id="main" className="legal-page">

<section className="page-hero legal-hero" aria-labelledby="privacy-title"><div className="page-hero-copy"><div className="eyebrow">Privacy notice</div><h1 id="privacy-title">Your information, handled with care.</h1><p>This notice explains what TaskCircuit collects, why we use it, and the choices available to you.</p><div className="legal-meta">Last updated: 13 December 2026</div></div></section>
<article className="legal-card">
<h2>1. Who we are</h2>
<p><strong>TASKCIRCUIT LIMITED</strong> is registered with Nigeria’s Corporate Affairs Commission (CAC) under RC 10036730. We are responsible for personal information collected through this website and for the business contact information we use to provide our services.</p>
<p>For a privacy question or request, email <a href="mailto:contact@taskcircuit.net?subject=Privacy%20request">contact@taskcircuit.net</a> with “Privacy request” in the subject line.</p>
<h2>2. Information we handle</h2>
<ul>
<li><strong>Enquiries:</strong> your name, work email, business name, package interest, the type of work you want to improve, and anything you include in your message.</li>
<li><strong>Conversations and consultations:</strong> details you share through email, WhatsApp, a booking service, or a meeting.</li>
<li><strong>Website analytics:</strong> anonymous information about how the website is used, such as pages visited, the website or link that brought you here, device type (phone, tablet or desktop), browser language and time zone, and which contact buttons were clicked. We do not record names, contact details or anything typed into forms for analytics.</li>
<li><strong>Client project information:</strong> information in the systems a client asks us to connect or automate. The exact information depends on the project and should be set out in its written scope.</li>
</ul>
<h2>3. Why we use it</h2>
<p>We use information to respond to enquiries, prepare consultations and quotes, provide and support automation services, maintain necessary business records, protect our website and services, and understand how visitors use the site.</p>
<p>Depending on the activity, we rely on steps requested before a contract, performance of an agreed service, legal obligations, legitimate interests in operating and improving our business, or consent where required. If we rely on consent, you can withdraw it.</p>
<h2>4. When information is shared</h2>
<p>We may use service providers to operate the website and deliver work. These may include our CRM, email and calendar services, website analytics, n8n or another workflow platform, hosting providers, and AI or integration services agreed for a client project. We share only what is needed for the relevant purpose.</p>
<p>Some providers may process or store information outside Nigeria. The provider and transfer arrangements can depend on the tools selected for a project. We do not sell personal information.</p>
<p>When we handle personal information within a client’s workflow, the client may be the data controller and TaskCircuit may act as a processor on the client’s documented instructions. The project agreement and any data-processing terms will describe the roles and safeguards for that work.</p>
<h2>5. How long we keep information</h2>
<ul>
<li>Enquiries that do not become projects are kept for up to 60 days after the last meaningful contact.</li>
<li>Client project data is kept while the project is active and, unless the project agreement says otherwise, returned or deleted within 60 days after the project ends.</li>
<li>Contracts, invoices, and other records may be kept longer where required for legal, tax, accounting, or dispute-resolution purposes.</li>
<li>Analytics information is kept according to the settings and retention controls of the analytics service we use.</li>
</ul>
<h2>6. Security and automated workflows</h2>
<p>We use safeguards intended to protect information from unauthorised access, loss, or misuse. Access to client systems and data is limited to what is needed for the agreed work. No online service can guarantee absolute security.</p>
<p>Our services can include AI-assisted or automated steps. The project scope should identify what runs automatically and where a person should review or approve an output. We do not use website enquiry data to make decisions about you solely by automated means.</p>
<h2>7. Your choices and rights</h2>
<p>Depending on the circumstances and applicable law, you may ask to access or correct your information, request deletion or restriction, object to some processing, request a portable copy, or withdraw consent where processing relies on consent. To make a request, email <a href="mailto:contact@taskcircuit.net?subject=Privacy%20request">contact@taskcircuit.net</a>.</p>
<p>You may also lodge a complaint with the <a href="https://ndpc.gov.ng/" target="_blank" rel="noopener noreferrer">Nigeria Data Protection Commission</a>.</p>
<h2>8. Cookies and analytics</h2>
<p>We run our own simple website analytics to understand site traffic and improve the website. It does not use cookies. A random visit ID is kept in your browser only for the current browsing session and is removed when you close the tab. Analytics events are sent to our n8n workflow platform and stored in our Google Sheets account, which we use to see overall trends such as visits, popular pages and traffic sources. We keep analytics data for up to 24 months and then delete or archive it. You can block this analytics with most privacy or ad-blocking browser extensions; the website will still work normally.</p>
<h2>9. Changes and contact</h2>
<p>We may update this notice when our services, providers, or legal requirements change. The latest version will appear on this page. For questions, contact <a href="mailto:contact@taskcircuit.net">contact@taskcircuit.net</a>.</p>
<div className="legal-note">This notice describes TaskCircuit’s website and service approach. A client project may need additional written data-processing terms based on the systems and information involved.</div>
</article>

    </main>
  );
}
