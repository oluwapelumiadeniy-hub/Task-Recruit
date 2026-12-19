# TaskCircuit website analytics: setup guide

Your website records anonymous visits and key clicks, n8n saves them in Google Sheets, and Looker Studio turns them into a dashboard. Everything is free, and it uses no cookies.

**What gets recorded:** pages viewed, where visitors came from, phone or desktop, a likely country (from the visitor's time zone), and these actions: WhatsApp clicks, booking clicks, email clicks, package button clicks, Christmas offer clicks, social link clicks and enquiries sent.

**What never gets recorded:** names, phone numbers, email addresses or anything typed into the form. Each visit gets a random ID that lasts only while that browser tab stays open.

**Tracking only runs on the live site** (taskcircuit.net). Previews and copies on your computer send nothing, so your own testing doesn't mix with real visitor numbers.

---

## Step 1: Add an "Analytics" tab to your Google Sheet (2 minutes)

1. Open the Google Sheet your enquiries go to, or create a new sheet called **TaskCircuit Analytics**.
2. Add a tab at the bottom and name it exactly **Analytics**.
3. Paste this into cell **A1**. It fills the header row, one name per column:

```
date,time,event,page,source,referrer,utm_source,utm_medium,utm_campaign,device,country,timezone,language,visit_id,label,package
```

   If everything lands in A1, select A1, then click **Data → Split text to columns**.
4. Copy the sheet's address from your browser's address bar. You'll need it in step 2.

## Step 2: Import the workflow into n8n (5 minutes)

1. In n8n, click **Create workflow**, then open the **⋯** menu (top right) and choose **Import from File**.
2. Choose **TaskCircuit-analytics-workflow.json**. Three nodes appear: *Website event → Check and clean → Save to Analytics sheet*.
3. Double-click **Save to Analytics sheet**:
   - **Credential:** pick the same Google account your enquiry workflow uses.
   - **Document:** paste the sheet address from step 1.
   - **Sheet:** check that it says **Analytics**.
4. Click **Save**, then turn the **Active** switch on (top right).

The workflow is already set up to:
- accept events only from https://taskcircuit.net;
- drop anything that isn't a known event;
- store values as plain text, so nobody can slip a spreadsheet formula in;
- **not** save a copy of every visit in n8n's execution history, so your server doesn't fill up.

## Step 3: Check it works (2 minutes)

Once the website is live on taskcircuit.net:
1. Open the site on your phone and visit two or three pages.
2. Within a minute, new rows should appear in the **Analytics** tab, with `page_view` in the *event* column.
3. Tap the WhatsApp button. A `whatsapp_click` row should appear.

If no rows appear:
- **Workflow switched off:** check the n8n workflow is **Active**.
- **Wrong address:** the website sends to `/webhook/taskcircuit-analytics`. Check the webhook node's path is exactly `taskcircuit-analytics`.
- **Testing somewhere else:** make sure you opened **taskcircuit.net** itself, not a preview or the file on your computer.

## Step 4: Build your dashboard in Looker Studio (15 minutes)

1. Go to **lookerstudio.google.com** and click **Create → Report**.
2. Choose **Google Sheets**, then your sheet, then the **Analytics** tab. Keep "Use first row as headers" ticked, and click **Add**.
3. Click **Resource → Manage added data sources → Edit**, and set the **date** field type to **Date (YYYY-MM-DD)**.
4. While you're there, click **Add a field** and create each of these, copying the formula exactly:

| Field name | Formula |
|---|---|
| Visits | `COUNT_DISTINCT(visit_id)` |
| Page views | `SUM(CASE WHEN event = "page_view" THEN 1 ELSE 0 END)` |
| Enquiries | `SUM(CASE WHEN event = "enquiry_sent" THEN 1 ELSE 0 END)` |
| WhatsApp clicks | `SUM(CASE WHEN event = "whatsapp_click" THEN 1 ELSE 0 END)` |
| Booking clicks | `SUM(CASE WHEN event = "booking_click" THEN 1 ELSE 0 END)` |
| Visits that made contact | `COUNT_DISTINCT(CASE WHEN event IN ("enquiry_sent", "whatsapp_click", "booking_click", "email_click") THEN visit_id ELSE NULL END)` |
| Contact rate | `Visits that made contact / Visits` (set the type to **Percent**) |

5. Add these to the page:

| Chart | Setup | Answers |
|---|---|---|
| **Date range control** | Top of the page | "Show me this week / this month" |
| **5 scorecards** | Visits, Page views, Enquiries, WhatsApp clicks, Contact rate | The headline numbers |
| **Time series** | Dimension: date · Metric: Visits | Is traffic growing? |
| **Bar chart** | Dimension: source · Metric: Visits | Where visitors come from |
| **Bar chart** | Dimension: source · Metric: Visits that made contact | Which sources bring clients |
| **Table** | Dimension: page · Metric: Page views | Most-viewed pages |
| **Donut chart** | Dimension: device · Metric: Visits | Phone vs desktop |
| **Table** | Dimension: country · Metric: Visits | Where visitors are |
| **Table** | Dimension: package · Metric: Record Count · Filter: event = package_click | Which package people choose |

6. Click **Share** to send the dashboard to yourself on your phone, and bookmark it.

## Tracking your own links (optional, recommended)

Add tags to links you share so you know exactly which post or bio brought people in:

- Instagram bio: `https://taskcircuit.net/?utm_source=instagram&utm_medium=bio`
- LinkedIn post: `https://taskcircuit.net/?utm_source=linkedin&utm_medium=post&utm_campaign=christmas-offer`
- WhatsApp status: `https://taskcircuit.net/?utm_source=whatsapp&utm_medium=status`

These show up in the *source* column, and in *utm_campaign* when you use it.

## Good to know

- **Numbers are close, not exact.** Some ad-blockers block analytics, and very quick visits may not register. This is normal for every analytics tool.
- **Sheet size:** Google Sheets holds about 10 million cells, which is roughly 600,000 rows here. At a few hundred visits a day that's years of data. If it ever gets big, move older rows to an "Analytics archive" tab.
- **Turning it off:** switch the n8n workflow to inactive. The website keeps working normally.
