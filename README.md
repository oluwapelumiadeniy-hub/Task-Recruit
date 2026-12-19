# TaskCircuit website (React)

The TaskCircuit website built with React and Vite. It has the same design, pages and features as the HTML version.

## Quick start: upload without installing anything

The `dist` folder already holds a finished build, ready to host.

**Hostinger (or any Apache hosting)**
1. Open File Manager and go to `public_html` for taskcircuit.net.
2. Delete the old website files.
3. Upload everything **inside** `dist`, including the hidden `.htaccess` file. In File Manager, turn on "Show hidden files" to check it's there.
4. Visit https://taskcircuit.net and click through the pages.

`.htaccess` makes page addresses like `/about` work, forces HTTPS, and sends old addresses such as `platform.html` to the new pages.

**Vercel or Netlify**
Connect the project (from GitHub or by uploading it). Use `npm run build` as the build command and `dist` as the output folder. `vercel.json` and `public/_redirects` already handle the page addresses.

## Making changes

You need Node.js 20 or newer.

```bash
npm install      # once
npm run dev      # live preview at http://localhost:5173
npm run build    # creates a fresh dist folder to upload
```

| To change… | Edit |
|---|---|
| WhatsApp number, email, booking link, n8n webhook, social links | `src/config.js` |
| Christmas offer end date | `SALE_END` in `src/config.js` |
| Page text | `src/pages/*.jsx` (one file per page) |
| Menu, footer, offer bar, logo | `src/components/Layout.jsx` |
| Testimonials | `src/components/Testimonials.jsx` |
| Enquiry form | `src/components/LeadForm.jsx` |
| Colours, spacing, fonts | `src/styles/site.css`, `src/styles/home.css` |
| Browser tab titles and descriptions | `src/lib/pageMeta.json` |
| Images (founder photo, icons, link preview image) | `public/assets/` |

## Page addresses

| Page | Address | Old address (redirects) |
|---|---|---|
| Home | `/` | `index.html` |
| Services | `/services` | `platform.html` |
| How it works | `/how-it-works` | `how-it-works.html` |
| Results | `/results` | `results.html` |
| Industries | `/industries` | `teams.html` |
| About | `/about` | `about.html` |
| FAQs | `/faq` | `faq.html` |
| Contact | `/contact` | `contact.html` |
| Privacy | `/privacy` | `privacy.html` |
| Terms | `/terms` | `terms.html` |

The package buttons link to `/contact?package=starter` (or `growth`, `custom`). This preselects the package in the form and adds it to the WhatsApp message, the email subject and the booking link.

## How the features work

- **Enquiry form:** sends `name, whatsapp, email, company, package, focus, message, source` as JSON to the n8n webhook. A visitor must give a WhatsApp number or an email. A hidden `website` field catches spam bots, and those submissions are never sent.
- **Christmas offer:** after `SALE_END` (31 December 2026, 23:59 Lagos time), the offer bar, the sale price, the sale lines and the Christmas logo switch off by themselves.
- **Footer year:** updates automatically.
- **Animations:** sections fade in as you scroll. They switch off for visitors who have reduced motion turned on.

## Website analytics

`src/lib/track.js` sends anonymous page views and key clicks (WhatsApp, booking, email, package buttons, offer bar, enquiries sent) to the n8n webhook set in `ANALYTICS` in `src/config.js`. It uses no cookies, and it only runs on taskcircuit.net, so testing elsewhere sends nothing. To set up the n8n workflow, the Google Sheet tab and the Looker Studio dashboard, follow `analytics/ANALYTICS-SETUP.md`.

## After launch

- In n8n, change the webhook's allowed origin (CORS) from `*` to `https://taskcircuit.net`.
- Submit `https://taskcircuit.net/sitemap.xml` in Google Search Console.
