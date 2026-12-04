# A-Z Tax & Accounting — website

A fast, static, multi-page site for **a-ztaxandaccounting.ca**. No frameworks, no build step, no CMS. Plain HTML, one stylesheet, one small JavaScript file. It can be hosted anywhere, including GitHub Pages for free.

---

## 1. What is in this folder

```
/
├── index.html                     Home
├── services/
│   ├── index.html                 Services overview
│   ├── bookkeeping/index.html     Bookkeeping services
│   ├── personal-tax/index.html    Personal tax (T1)
│   ├── corporate-tax/index.html   Corporate tax & year-end (T2)
│   ├── payroll/index.html         Payroll, WSIB, T4s
│   ├── hst-filing/index.html      GST/HST filing
│   └── cra-audit-support/index.html  CRA audit and review help
├── resources/
│   ├── index.html                 Resources hub (guides)
│   ├── t2-filing-deadline/index.html   T2 corporate return deadlines
│   ├── gst-hst-filing-deadline/index.html  GST/HST deadlines and penalties
│   └── t1-filing-deadline/index.html   T1 deadlines for sole proprietors and landlords
├── about/index.html
├── contact/index.html                Contact page with in-page form confirmation
├── contact/thanks/index.html         Fallback thank-you page (no-JS submissions)
├── 404.html                       Custom not-found page
├── assets/
│   ├── css/styles.css             All styling
│   ├── js/main.js                 Mobile menu, scroll effects
│   └── img/                       Logo icon, social share image
├── robots.txt
├── sitemap.xml
├── llms.txt                       Plain-language summary for AI assistants
├── site.webmanifest
├── CNAME                          GitHub Pages custom domain
└── .nojekyll                      Tells GitHub Pages not to run Jekyll
```

Every page is self-contained HTML. To change wording, open the file and edit the text — the header and footer are repeated in each page, so if you change a phone number, search and replace it across all files.

---

## 2. Publish on GitHub Pages

1. Create a GitHub account or use your existing one.
2. Create a new repository, for example `az-tax-website`. Keep it **Public** (Pages on a free account requires public).
3. Upload everything in this folder to the root of the repository. You can drag the files into the GitHub web interface, or from a terminal:

   ```bash
   cd path/to/this/folder
   git init
   git add .
   git commit -m "New website"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/az-tax-website.git
   git push -u origin main
   ```

4. In the repository go to **Settings → Pages**.
5. Under **Build and deployment**, set Source to **Deploy from a branch**, Branch **main**, folder **/ (root)**, then **Save**.
6. Wait a minute. The site appears at `https://YOUR-USERNAME.github.io/az-tax-website/`.
7. Under **Custom domain**, enter `a-ztaxandaccounting.ca` and save. The `CNAME` file in this folder already contains that domain, so this step should be detected automatically.
8. Tick **Enforce HTTPS** once the certificate is issued (usually within an hour).

### Point the domain at GitHub

At your domain registrar (or Cloudflare, if you use it), set these DNS records:

| Type | Name | Value |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `YOUR-USERNAME.github.io` |

Optional IPv6 records (AAAA) for the apex:

```
2606:50c0:8000::153
2606:50c0:8001::153
2606:50c0:8002::153
2606:50c0:8003::153
```

If the domain is on Cloudflare, set the records to **DNS only** (grey cloud) until GitHub issues the certificate, then you can enable proxying.

**Important:** do not delete the old Canva site until DNS has fully switched over. Keep it live for a week as a fallback.

---

## 3. Before you go live — five things to confirm

These are real business facts, so please check them rather than assume:

1. **Phone number.** The site uses **289-652-5309**, taken from your current website. Directories also list 289-400-7874. Replace it everywhere if that is wrong (search all `.html` files).
2. **Hours.** Currently Mon–Fri 9:00–18:00 and Sat 9:00–13:00, from a public directory listing. Adjust in `index.html`, `contact/index.html`, the footer of every page, and in the structured data at the top of each page (`"opens"` / `"closes"`).
3. **Postal code.** The site uses **L5V 2J3** (as on your current site). OpenStreetMap returns **L5V 2Y6** for 892 Blyleven Blvd — confirm which is correct.
4. **Reviews.** The site states **4.7 from 91 reviews**, which reflects public listings at the time of writing. If the count changes materially, update the text and the `aggregateRating` block.
5. **Contact form activation.** The form posts to [FormSubmit](https://formsubmit.co), a free service that forwards submissions to your email. The first submission triggers a confirmation email to `imran@a-ztaxandaccounting.ca` — click the link in it once, and the form will work from then on. (If you would rather not use it, delete the `<form>` and keep the phone and email links.)

---

## 4. What changed, and why

**Structure**
- Was: one long Canva page plus a leftover restaurant-template URL in the sitemap.
- Now: nine real pages, each targeting one service and one search intent, with the old template URL redirected to the home page.

**Search optimisation**
- Unique title tag and meta description on every page, all under recommended lengths.
- One `H1` per page containing the main keyword, with supporting `H2`/`H3` structure.
- Canonical URLs, Open Graph and Twitter cards, `robots.txt`, XML sitemap, 404 page.
- Structured data (JSON-LD): `AccountingService` / `LocalBusiness` with address, geo, hours, service catalogue and rating; `Service`, `FAQPage`, `BreadcrumbList`, `WebSite`, `Person`.
- Internal linking between services, plus service-plus-city phrases (bookkeeping Mississauga, T2 accountant Mississauga, GST/HST filing Mississauga, and so on).
- Substantive service copy covering the questions clients actually search: T2 deadlines, HST thresholds, T4 dates, salary versus dividends, CRA review letters.

**AI readiness**
- `llms.txt` gives assistants a clean summary of services, hours, service area and FAQs.
- `robots.txt` explicitly allows GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot and Google-Extended.
- Semantic HTML, complete sentences, question-and-answer blocks and a consistent business entity in structured data — the things answer engines read.

**Design and performance**
- No images above the fold, no page builder scripts, roughly 30 KB of HTML and CSS per page. Loads in well under a second on mobile data.
- Responsive down to 320 px, keyboard-accessible navigation, visible focus states, reduced-motion support, semantic landmarks.
- Sticky header with click-to-call and a single conversion path: book a consultation.

---

## 5. Recommended next steps (off-site)

The website can only do so much. These have more impact on local rankings than any further page edits:

1. **Google Business Profile** — claim or update it, choose primary category "Accountant" and secondary "Tax preparation service" and "Bookkeeping service", add the new website URL, hours, services and 10+ photos. This is the single biggest local SEO lever.
2. **Google Search Console** — add the domain, submit `https://a-ztaxandaccounting.ca/sitemap.xml`, and request indexing for each page.
3. **Bing Webmaster Tools** — import from Search Console; Bing also feeds several AI assistants.
4. **Consistency** — make sure the name, address and phone match exactly across Google, Bing, Apple Maps, Yelp, BBB, LinkedIn and any directory that lists the 289-400-7874 number.
5. **Reviews** — ask every satisfied client for a Google review with a direct link. Review count and recency are weighted heavily.
6. **Content** — two useful articles per quarter (for example "T2 filing deadlines for Ontario corporations" or "When should a Mississauga contractor register for HST?") would give the site more entry points. Add them as `/resources/<slug>/` pages and link them from the relevant service pages.
7. **Photography** — a real photo of the office and of Imran would improve trust and social sharing more than stock imagery. Add them as WebP files and update the Open Graph image if you do.

---

## 6. Editing tips

- Colours and spacing live at the top of `assets/css/styles.css` in `:root`.
- The services menu is repeated in each page's header. If you add a service, add it to the menu on every page, to `sitemap.xml`, and to `llms.txt`.
- Keep title tags under 60 characters and descriptions under 160.
- Do not remove the JSON-LD `<script>` blocks; they are what search engines and AI assistants use to understand the business.
