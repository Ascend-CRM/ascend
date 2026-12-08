# Ascend CRM website, first round

Static site, plain HTML, CSS and JS. No build step and nothing to install.
Built from the approved concept (version 89, Nov 17 2026).

## Pages

| URL | File |
|---|---|
| `/` | `index.html` |
| `/crm` | `crm/index.html` |
| `/meta-ads` | `meta-ads/index.html` |
| `/websites` | `websites/index.html` |
| `/about` | `about/index.html` |
| `/book-strategy-call` | `book-strategy-call/index.html` |

Shared files live in `assets/`: one stylesheet (`assets/css/site.css`), one script
(`assets/js/site.js`) and the images (`assets/img/`). Each page sets
`<body data-page="...">` so the script knows which page it's on.

Every "Book a free strategy call" button goes to `/book-strategy-call`.
That page embeds the same calendar as the current site: **Marketing Strategy
Call with Josh** (calendar `VGJzlLm3xgHXMFZXvs69`), with Ascend's
`form_embed.js` loaded for auto height and a backup "Open Josh's calendar" link
under it.

## Putting it on Vercel

1. Put everything in this folder at the root of the GitHub repo Vercel deploys
   from (or run `npx vercel` from inside this folder).
2. In the Vercel project: Framework Preset **Other**, no build command, output
   directory left as the root.
3. `vercel.json` turns on clean URLs (`/crm`, not `/crm/index.html`) and
   redirects old links (`/schedule`, the previous site's pages) to the new ones.

Links and images use root paths (`/crm`, `/assets/...`), so double-clicking
a file on your computer won't show the styles. To preview locally, run
`npx serve` inside this folder and open the address it prints.

## Before it goes live

- **Chat bubble:** Ascend CRM chat widget "Ascend Website" (id 69e004390c3ae5a2a8b0c617),
  answered by the "Ascend Website Assistant" Conversation AI agent. Loaded once from
  `assets/js/site.js`; change its look and wording in the CRM, not here.
- **Footer:** "Privacy · Terms" are plain text with no pages yet.
- **Canonical tags** point at `https://www.ascendcrm.io/...` (the live domain).
- **Old pages:** `vercel.json` redirects the old site's URLs (`/services`, `/contact`,
  `/full-crm-service`, `/ai-employee`, `/database-reactivation-system`,
  `/5-star-review-system`, `/automated-referral-system`) to the closest new page.
  Remove a redirect if that page gets rebuilt.
- **Photo credit:** the landscaping before/after photos are CC BY 2.0 and need
  the credit line under the sliders on the Home page. Keep it while those
  photos are used.
- **Sample work:** the before/after sliders and the HVAC sites on the Websites
  page are real licensed photos, not Ascend clients. Swap in real client shots
  (with their OK) when you have them. A "Recent builds" gallery can go back on
  the Websites page at that point.

All photos are licensed (Unsplash License, CC BY 2.0 or public domain), and
none are AI-made. Sabayo has the full list of photo sources.

Internal preview notes from the concept are hidden on this build by
`class="hide-tbd"` on each page's `<body>`.
