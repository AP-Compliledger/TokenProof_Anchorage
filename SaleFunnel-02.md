

















I've completed a full audit of the current tokenproof-dashboard codebase. Here's my in-depth mapping against the enterprise sales-funnel spec you shared, what's missing in the frontend, and exactly how GoHighLevel (GHL) should be wired in at each stage.

---

# TokenProof × Enterprise Sales Funnel — Deep Audit & Build Plan

## 0) One-line verdict

**What you have today is a *product dashboard*, not a *revenue system*.** The site is essentially a demo/explorer UI wrapped in a single marketing page (`@/Users/arpitsingh/Desktop/GitHub Flies/tokenproof-dashboard/src/pages/LandingPage.tsx:1-375`). There is **zero lead capture, zero qualification, zero routing, zero nurture, zero analytics, zero CRM**. GoHighLevel is going to fill almost all of that gap — but the frontend also needs 8–10 new pages and a restructured CTA hierarchy for GHL to even have something to latch onto.

---

## 1) Current state — what exists in the repo

### Routes (`@/Users/arpitsingh/Desktop/GitHub Flies/tokenproof-dashboard/src/routes.tsx:15-32`)

| Route | Purpose | Funnel role today | Correct funnel role |
|---|---|---|---|
| `/` → [LandingPage](cci:1://file:///Users/arpitsingh/Desktop/GitHub%20Flies/tokenproof-dashboard/src/pages/LandingPage.tsx:24:0-373:1) | Marketing homepage | Top + Mid + Bottom all crammed into one page | Top-of-funnel only |
| `/protocol` → `Dashboard` | Product dashboard | Product UI | **Gated** product demo OR post-login |
| `/proofs` | Product | Product UI | Gated |
| `/decision` | Product | Product UI | Gated |
| `/passport` | Product | Product UI | Gated |
| `/explorer`, `/explorer/:id` | Public verification | Public utility | Keep public — SEO/trust asset |
| `/network` | Product | Product UI | Gated |
| `/timeline` | Product | Product UI | Gated |
| `/governance` | Product | Product UI | Gated |
| `/api` → `ApiDocsPage` | Developer docs | Mid-funnel asset | Keep, plus add gated API key request |
| `/submit-proof` | Product | Product UI | Gated |

### Landing page sections today (`@/Users/arpitsingh/Desktop/GitHub Flies/tokenproof-dashboard/src/pages/LandingPage.tsx:25-374`)

1. WebGL Hero with two CTAs: **"Explore Verification"** and **"View Dashboard"** (`@/Users/arpitsingh/Desktop/GitHub Flies/tokenproof-dashboard/src/components/Hero.tsx:300-316`)
2. "Complete Compliance Infrastructure" — 6 feature cards
3. "Three-Tier Status System" — Certified/Conditional/Revoked
4. "Built for Every Stakeholder" — Issuers / Regulators / Investors (three personas, good seed)
5. "Built on Modern Infrastructure" — tech stack (irrelevant to buyers, remove or move)
6. "Ready to Get Started?" CTA → again only `/protocol` and `/api`
7. [ModernFooter](cci:1://file:///Users/arpitsingh/Desktop/GitHub%20Flies/tokenproof-dashboard/src/components/ModernFooter.tsx:39:0-129:1) — links mostly go to hash fragments that don't exist (`@/Users/arpitsingh/Desktop/GitHub Flies/tokenproof-dashboard/src/components/ModernFooter.tsx:26-38`)

### Navbar (`@/Users/arpitsingh/Desktop/GitHub Flies/tokenproof-dashboard/src/components/ModernNavbar.tsx:245-280`)

Only exposes **Protocol / Tools / Explorer**. **No "Solutions", no "Industries", no "Pricing", no "Resources", no "Company", no "Book a demo" CTA.**

### What is completely absent

- **No lead-capture forms** anywhere (zero uses of `react-hook-form` on a marketing surface, even though it's installed in `@/Users/arpitsingh/Desktop/GitHub Flies/tokenproof-dashboard/package.json:57`).
- **No GA4, no GTM, no pixel** — `@/Users/arpitsingh/Desktop/GitHub Flies/tokenproof-dashboard/index.html:1-27` has no scripts.
- **No CRM / marketing automation integration.**
- **No privacy, cookie, terms, or security pages** — the footer links resolve to `/#privacy`, `/#cookies`, `/#security`, `/#about` which are **dead hash fragments on `/`**.
- **No pricing page.**
- **No "Book a demo" / "Contact sales" / "Request access" flows.**
- **No case studies, no customer logos, no testimonials, no analyst mentions.**
- **No security/compliance trust page** (ironic for a compliance product).
- **No industry pages, no persona pages, no comparison pages.**
- **No content/blog hub, no webinar/resource center, no ROI calculator.**
- **No chat widget, no scheduling widget, no exit-intent.**
- **No thank-you pages / confirmation flows.**
- **No nurture, no retargeting setup.**
- **No consent management** (EU/UK/CA exposure = compliance risk for a compliance SaaS).
- **No UTM-aware capture / attribution.**

---

## 2) Funnel gap analysis — section by section from your doc

### A. Traffic acquisition layer
**Status: Not ready.** No UTM capture, no ad pixels, no landing pages to route paid traffic to.

**What to do:**
- Reserve sub-routes `/lp/*` (ad landing pages) — never point ads at `/`.
- Capture `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `gclid`, `fbclid`, `li_fat_id` on first visit into a `sessionStorage`/`localStorage` layer, then attach to every form submission.
- Install GTM container in `@/Users/arpitsingh/Desktop/GitHub Flies/tokenproof-dashboard/index.html:3-21`; load GA4, LinkedIn Insight Tag, Google Ads, Meta Pixel through GTM.

### B. Entry pages
**Status: One generic homepage doing seven jobs.** Must split.

### C. Messaging architecture
**Status: Hero copy is decent** ("Compliance Workflow for Tokenized Markets" at `@/Users/arpitsingh/Desktop/GitHub Flies/tokenproof-dashboard/src/components/Hero.tsx:281`) but the rest reads like a spec sheet, not a buyer narrative. **No problem framing, no outcome framing, no differentiation, no proof.**

### D. Conversion paths
**Status: Broken.** Only two CTAs site-wide — both push into a product exploration, not a sales conversation. An enterprise buyer with money literally cannot tell you they want to buy.

### E. Lead capture system
**Status: 0 forms, 0 chat, 0 scheduler.**

### F. Qualification layer
**Status: Nonexistent.** This is where GHL does most of its value-add.

### G. Routing & handoff
**Status: Nonexistent.** `contact@compliledger.com` mailto link (`@/Users/arpitsingh/Desktop/GitHub Flies/tokenproof-dashboard/src/components/ModernFooter.tsx:108-111`) is the entire handoff layer.

### H. Nurture
**Status: Nonexistent.**

### I. Trust & risk reduction
**Status: Weak.** No logos, no case studies, no SOC 2 / ISO / security statement, no team page, no leadership credibility. For a compliance product this is disqualifying.

### J. Measurement & optimization
**Status: Nonexistent.**

---

## 3) Target architecture — pages to build

Below is the route map you should grow into. **Marked `[GATED]` = form gate in front of content. `[FORM]` = page primarily exists to convert.** All new marketing pages should live in `@/Users/arpitsingh/Desktop/GitHub Flies/tokenproof-dashboard/src/pages/` and be added to `@/Users/arpitsingh/Desktop/GitHub Flies/tokenproof-dashboard/src/routes.tsx:15-32`.

### Top of funnel (public, SEO)

| Route | Purpose | Primary CTA |
|---|---|---|
| `/` (rework) | Positioning + persona pick + proof | Book a demo |
| `/solutions/issuers` | Persona page | Book a demo |
| `/solutions/regulators` | Persona page | Request briefing |
| `/solutions/investors` | Persona page | Verify an asset → `/explorer` |
| `/solutions/exchanges` | Persona page | Talk to partnerships |
| `/industries/rwa` | Real-world assets | Book a demo |
| `/industries/stablecoins` | Vertical | Book a demo |
| `/industries/security-tokens` | Vertical | Book a demo |
| `/why-tokenproof` | Differentiation | Book a demo |
| `/vs/<competitor>` | Comparison pages (SEO gold) | Book a demo |
| `/resources` | Content hub | Subscribe |
| `/resources/blog`, `/resources/blog/:slug` | Thought leadership | Gated asset CTA |
| `/customers` | Case study index | Book a demo |
| `/customers/:slug` | Case study detail | Book a demo |
| `/explorer` (keep) | Public verification utility | — (SEO + trust) |

### Mid funnel

| Route | Purpose |
|---|---|
| `/product` | Product overview (ungated) |
| `/product/proofs`, `/product/passport`, `/product/attestations` | Feature deep-dives |
| `/integrations` | Ecosystem / integrations list |
| `/resources/guide/:slug` **[GATED]** | Whitepapers, benchmarks |
| `/resources/webinars` **[GATED]** | Registrations |
| `/resources/roi-calculator` **[FORM]** | Interactive, email to unlock results PDF |
| `/security` | SOC 2, ISO, data handling, subprocessors |
| `/trust` | Uptime, security, compliance artifacts |

### Bottom of funnel

| Route | Purpose |
|---|---|
| `/demo` **[FORM]** | Qualified demo request |
| `/contact-sales` **[FORM]** | Pricing / procurement conversation |
| `/pricing` | Plan tiers + "Contact sales" for enterprise |
| `/book` | Embedded GHL scheduler (fallback) |
| `/partners` **[FORM]** | Partnerships inquiry |
| `/procurement/security-pack` **[FORM]** | Gated SOC 2, pen-test report request |
| `/developer/api-access` **[FORM]** | Request API keys |
| `/trial` **[FORM]** | Sandbox access request |

### Post-conversion & legal

| Route | Purpose |
|---|---|
| `/thanks/demo` | Post-demo thank-you + calendar + content |
| `/thanks/contact` | Post-contact thank-you |
| `/thanks/download` | Post-download + email confirmation |
| `/thanks/subscribe` | Post-subscribe |
| `/legal/privacy` | Privacy Policy |
| `/legal/terms` | Terms of Service |
| `/legal/cookies` | Cookie Policy |
| `/legal/dpa` | Data Processing Agreement |
| `/legal/subprocessors` | Subprocessor list |

### Product app (keep, but gated)

Everything currently under `/protocol`, `/proofs`, `/decision`, `/passport`, `/network`, `/timeline`, `/governance`, `/submit-proof` should sit behind an **auth/demo-access gate** for non-public workspaces. Public explorer stays public.

---

## 4) Frontend changes — what's wrong and how to fix it

### 4.1 Hero (`@/Users/arpitsingh/Desktop/GitHub Flies/tokenproof-dashboard/src/components/Hero.tsx:247-327`)

**Problems:**
- CTAs "Explore Verification" and "View Dashboard" are both **low-intent, product-exploration actions**. A buyer cannot self-identify.
- No proof (no logos, no stat, no "trusted by"), no role-based entry.

**Fix:**
- Primary CTA → **"Book a Demo"** (opens GHL booking modal or routes to `/demo`).
- Secondary CTA → **"Verify an Asset"** (→ `/explorer`) — preserves your public-utility moat.
- Add a tertiary, persona-based row under the hero: *"I'm an Issuer / Regulator / Investor / Exchange"* — four cards, each routing to its persona page. (The `Users Cases` section already defines three of these at `@/Users/arpitsingh/Desktop/GitHub Flies/tokenproof-dashboard/src/pages/LandingPage.tsx:182-272` — promote that upward.)
- Add a "Trusted by" logo bar directly under the hero (even 5 logos is fine).
- Tagline refinement: lead with **business outcome** (e.g., "Close your token compliance gap with verifiable, on-chain proof") — your current tagline is descriptive, not outcome-driven.

### 4.2 Landing page structure (`@/Users/arpitsingh/Desktop/GitHub Flies/tokenproof-dashboard/src/pages/LandingPage.tsx:25-374`)

Replace the current single-column feature dump with this order:

1. Hero (fixed as above)
2. Logo bar ("Trusted by")
3. Problem framing section ("Tokenized markets are stuck on compliance. Here's why.")
4. Outcome / Solution ("TokenProof gives you X, Y, Z")
5. Persona routing (4 cards → persona pages)
6. Product pillars (3 cards, not 6; collapse the current 6 feature cards at `@/Users/arpitsingh/Desktop/GitHub Flies/tokenproof-dashboard/src/pages/LandingPage.tsx:44-122`)
7. How it works (3-step diagram)
8. Proof layer — case study card, quote carousel, analyst/partner mentions
9. Three-tier status (keep — it's strong)
10. Security & compliance strip (SOC 2 / ISO / Algorand Foundation partner)
11. ROI / outcome stats
12. FAQ (top 8 enterprise objections)
13. Final CTA — **two paths**: "Book a Demo" + "Talk to Sales"
14. Footer (fixed)

**Delete/move:** "Built on Modern Infrastructure" tech stack section at `@/Users/arpitsingh/Desktop/GitHub Flies/tokenproof-dashboard/src/pages/LandingPage.tsx:274-333` — enterprise buyers don't care about React 18 + Vite. Move to `/why-tokenproof` or `/security` if needed.

### 4.3 Navbar (`@/Users/arpitsingh/Desktop/GitHub Flies/tokenproof-dashboard/src/components/ModernNavbar.tsx:245-280`)

Restructure `navLinks`:

- **Solutions** (dropdown) → Issuers, Regulators, Investors, Exchanges
- **Industries** (dropdown) → RWA, Stablecoins, Security Tokens
- **Product** (dropdown) → Protocol, Passport, Explorer, API, How it works
- **Resources** (dropdown) → Blog, Case Studies, Webinars, ROI Calculator, Docs
- **Pricing** (direct link)
- **Company** (dropdown) → About, Security, Careers, Contact

Right-side CTA area (`@/Users/arpitsingh/Desktop/GitHub Flies/tokenproof-dashboard/src/components/ModernNavbar.tsx:376-384`) should get a persistent primary button: **"Book a Demo"**. Mode switcher + connection badge belong in the product app shell, not marketing navbar.

### 4.4 Footer (`@/Users/arpitsingh/Desktop/GitHub Flies/tokenproof-dashboard/src/components/ModernFooter.tsx:4-38`)

**Fix dead hash links.** `/#about`, `/#security`, `/#privacy`, `/#terms`, `/#cookies` all resolve to nothing. Wire to real `/legal/*`, `/security`, `/about` routes.

Add newsletter signup (email-only) in footer → GHL list.

### 4.5 CTAs — intent ladder

Today: one ladder rung. Target:

| Intent level | CTA | Route | Form depth |
|---|---|---|---|
| Cold | "Read the guide" | `/resources/guide/:slug` | email only |
| Warm | "Subscribe" | footer | email only |
| Educational | "Watch webinar" | `/resources/webinars` | email, company, role |
| Evaluating | "See it in action" | `/product` + self-serve tour | none |
| High intent | "Book a demo" | `/demo` | full BANT-ish |
| Buying | "Contact sales" | `/contact-sales` | full + timeline + budget |
| Procurement | "Request security pack" | `/procurement/security-pack` | company, role, NDA toggle |
| Developer | "Request API access" | `/developer/api-access` | GitHub, use case |

### 4.6 Forms — rules

- Use `react-hook-form` + `zod` (both already installed — `@/Users/arpitsingh/Desktop/GitHub Flies/tokenproof-dashboard/package.json:16,57,66`).
- Every form POSTs to a thin serverless endpoint that forwards to **GHL via webhook + custom fields** (not directly client→GHL, to avoid leaking API tokens and to allow enrichment).
- Attach stored UTM + `referrer` + `page_path` to every submission.
- Always redirect to `/thanks/*` (enables GA4 conversion + retargeting pixel fire).
- Email-verification on high-intent forms (catch disposable emails).
- Honeypot + hCaptcha/Turnstile on all public forms.

### 4.7 Analytics & consent

Add to `@/Users/arpitsingh/Desktop/GitHub Flies/tokenproof-dashboard/index.html`:

- GTM container snippet (single source of truth)
- Consent banner component (e.g., lightweight, or via Cookiebot/Osano)
- GTM fires GA4 + LinkedIn Insight Tag + Google Ads + Meta Pixel **only after consent** per region

Create a `@/Users/arpitsingh/Desktop/GitHub Flies/tokenproof-dashboard/src/lib/analytics.ts` helper with typed events:
- `page_view`, `cta_click`, `form_start`, `form_submit`, `demo_booked`, `asset_downloaded`, `explorer_search`, `api_docs_viewed`.

---

## 5) Where and how GoHighLevel plugs in

GHL is going to be your **CRM + pipeline + workflows + calendars + email/SMS + forms + chat + landing-page overflow + reporting** layer. You are not going to use GHL to host the main site — the main site stays React/Vite. GHL lives behind it.

### 5.1 GHL sub-account setup

- **One sub-account** for CompliLedger / TokenProof. (If you later separate brands, fork sub-accounts.)
- Connect: domain (for link tracking, email sending), Stripe (future), Google/Outlook calendars for each AE/SDR, LinkedIn (for conversation sync if enabled), and a verified sending domain (SPF/DKIM/DMARC).

### 5.2 Custom fields (in GHL Contact + Opportunity)

On **Contact**:
- `company`, `role`, `seniority`, `company_size`, `industry`, `geography`
- `icp_fit_score` (calculated), `intent_score` (calculated)
- `use_case`, `timeline`, `budget_range`, `tech_stack`, `compliance_need`
- `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `first_touch_source`, `last_touch_source`
- `first_page`, `last_page`, `demo_requested_at`, `first_form_submitted`
- `gdpr_consent`, `marketing_opt_in`

On **Opportunity**:
- `deal_type` (issuer / regulator / exchange / partner / API)
- `expected_arr`, `stage`, `source_campaign`, `technical_evaluator`, `economic_buyer`, `champion`

### 5.3 Pipelines

Create **two** pipelines:

**Pipeline 1 — Lead Lifecycle** (marketing owned):
`New → MQL → SQL → Disqualified → Converted to Opportunity`

**Pipeline 2 — Sales Pipeline** (sales owned):
`Discovery → Demo Scheduled → Demo Completed → Technical Evaluation → Security Review → Proposal → Procurement → Closed-Won → Closed-Lost`

**Pipeline 3 (optional) — Partnerships:**
`Inbound → Qualification → MOU → Integrated → Joint GTM`

### 5.4 Forms — map each frontend form to a GHL asset

| Frontend form | GHL object | Notes |
|---|---|---|
| `/demo` | GHL Form + Calendar (round-robin) | Book directly, not a two-step |
| `/contact-sales` | GHL Form | Routes to AE by territory/segment |
| `/pricing` "Get enterprise quote" | GHL Form | Tagged `pricing_inquiry` |
| `/resources/guide/*` gate | GHL Form | Delivers asset via email workflow |
| `/resources/webinars` | GHL Calendar + Form | Webinar reminder automation |
| Footer newsletter | GHL Form | Double opt-in |
| `/procurement/security-pack` | GHL Form | Triggers NDA workflow |
| `/developer/api-access` | GHL Form | Routes to DevRel queue |
| `/partners` | GHL Form | Partnerships pipeline |
| `/trial` | GHL Form | SDR follow-up SLA 15 min |

**Technical wiring options (pick one, recommend #2):**

1. Embed GHL-hosted forms via `<iframe>` — fastest, least flexible.
2. **Recommended:** keep native React forms → POST to `/api/lead` (serverless) → forwards to **GHL "Inbound Webhook" trigger** with mapped fields + UTM + IP + user-agent → workflow creates Contact + Opportunity. This gives you full UX control and one enrichment point.
3. Use GHL API v2 directly from serverless — fine, but inbound webhook is simpler.

### 5.5 Calendars

- AE round-robin calendar for `/demo` (15-min qualifier or 30-min full demo based on form answers).
- Separate calendars per segment (US / EU / APAC) if timezones matter.
- DevRel calendar for `/developer/api-access`.
- Partnership calendar for `/partners`.

### 5.6 Workflows (GHL automations)

Minimum set:

- **WF-01 New Lead** — on form submit: enrich (Clearbit/Apollo via Zapier if needed), compute `icp_fit_score`, tag, assign owner, notify via Slack, send confirmation email, add to nurture.
- **WF-02 Demo Booked** — confirmation, calendar invite, 24h + 1h reminders (email + SMS if opted-in), pre-demo questionnaire, post-no-show recovery.
- **WF-03 Demo Completed** — follow-up email with recording + next steps + case study, move to `Technical Evaluation`.
- **WF-04 Nurture — Issuer Track** — 6-email sequence over 30 days with stage-appropriate content.
- **WF-05 Nurture — Regulator Track** — separate cadence, less promotional, more analytical.
- **WF-06 Nurture — Developer Track** — docs, code samples, API quickstart.
- **WF-07 MQL→SQL Handoff** — when intent score crosses threshold, create SQL + task for AE with 24h SLA.
- **WF-08 Stalled Deal Recovery** — if opportunity untouched 14 days, re-engagement sequence.
- **WF-09 Closed-Lost Recycle** — 90-day re-engagement.
- **WF-10 Customer Onboarding** — on Closed-Won, kick off onboarding + expansion track.
- **WF-11 Security Pack Request** — NDA generation (via integrated e-sign), deliver artifacts.
- **WF-12 Webinar** — registration → reminders → attended/no-show branching.

### 5.7 Lead scoring (GHL Contact scoring or workflow-driven)

- **ICP fit (0–50):** company size, industry, geography, role seniority.
- **Engagement (0–50):** pages viewed, assets downloaded, demo requested, repeat sessions, email opens/clicks.
- **Threshold:** ≥60 → MQL. ≥80 + high-intent action → SQL, auto-assign.

### 5.8 Conversations + Chat

GHL "Conversations" consolidates email + SMS + live chat. Add the **GHL chat widget** to the site (single script tag in `@/Users/arpitsingh/Desktop/GitHub Flies/tokenproof-dashboard/index.html`). Routes: business-hours → live AE; after hours → bot qualifier → calendar link.

### 5.9 Attribution + reporting

- Every submission stamps UTM/first-touch/last-touch in Contact custom fields.
- Build GHL dashboards: *Leads by source*, *MQL→SQL→Opp conversion*, *Pipeline created by campaign*, *Speed-to-lead*, *Demo show-rate*, *Closed-Won by segment*.
- Push closed-won values back to GA4 via offline conversion import for paid-ads ROAS optimization.

### 5.10 Where GHL *does not* belong

- Do **not** host `/` or any SEO-critical page in GHL. Keep them in your Vite app for control, speed, and SEO.
- Do **not** use GHL for the product app (`/protocol`, `/explorer`, etc.).
- Use GHL **Funnels** only for quick campaign-specific throwaway landing pages (`/lp/*`) when the dev team can't turn around a React page fast enough.

---

## 6) Measurement plan (GA4 + GHL)

### 6.1 GA4 events (via GTM)

- `page_view` (auto)
- `scroll_depth` (25/50/75/100)
- `cta_click` (params: `cta_id`, `location`, `destination`)
- `form_start`, `form_submit`, `form_error` (params: `form_id`)
- `demo_requested`, `demo_booked`, `demo_completed`
- `asset_download` (params: `asset_slug`, `asset_type`)
- `explorer_search`, `explorer_result_view`
- `api_docs_viewed`
- `video_play`, `video_complete`
- Conversions: `demo_booked`, `contact_sales_submitted`, `security_pack_requested`, `api_access_requested`, `trial_started`.

### 6.2 KPIs

From your doc, the chain you must instrument:

`Visitor → Engaged → Lead → MQL → SQL → Meeting → Opportunity → Pipeline $ → Closed-Won $`

Dashboards (in Looker Studio or GHL):
- Channel × page × persona conversion funnel
- Speed-to-lead (minutes from submit → first AE touch)
- Demo show-rate, no-show-rate
- MQL→SQL, SQL→Opp, Opp→Won rates per source
- CAC & payback by channel (once spend data flows in)

---

## 7) Trust & risk-reduction — minimum needed before enterprise outreach

- `/security` with: data flow diagram, encryption at rest/in transit, SOC 2 status (or roadmap), ISO 27001 status, pen-test cadence, hosting regions, backup/DR.
- `/legal/privacy`, `/legal/terms`, `/legal/cookies`, `/legal/dpa`, `/legal/subprocessors`.
- Customer logos (even 3–5 design partners is fine).
- One case study with named customer + measurable outcome.
- Leadership/team page with LinkedIn links.
- Uptime/status page (can be Statuspage.io or a simple `/status` route).

---

## 8) Phased rollout plan

### Phase 1 — Foundations (Week 1–2)
- GTM + GA4 + consent banner + UTM capture lib.
- `/legal/*`, `/security`, real footer links.
- Single new page: `/demo` with GHL-backed form + calendar.
- Replace hero secondary CTA with "Book a Demo".
- GHL sub-account baseline: pipelines, custom fields, WF-01, WF-02.

### Phase 2 — Persona & intent routing (Week 3–4)
- `/solutions/{issuers,regulators,investors,exchanges}`.
- `/contact-sales`, `/pricing` (or "Contact for pricing" placeholder), `/procurement/security-pack`, `/developer/api-access`.
- Chat widget live.
- Nurture workflows WF-03 to WF-07.

### Phase 3 — Content & trust (Week 5–6)
- `/customers`, `/customers/:slug` with 1–2 case studies.
- `/resources` hub + first 3 blog posts + 1 gated guide.
- Logo bar on homepage, proof section live.
- Webinar infrastructure (WF-12).

### Phase 4 — Optimization (Week 7+)
- A/B test hero, CTAs, pricing page presentation.
- Retargeting audiences in LinkedIn/Meta.
- Closed-won feedback loop into GA4 offline conversions.
- Scoring thresholds tuned on real data.

---

## 9) Concrete "what's wrong in the frontend right now" list

Sharp list, ranked by revenue impact:

1. **No "Book a demo" CTA anywhere.** (`@/Users/arpitsingh/Desktop/GitHub Flies/tokenproof-dashboard/src/components/Hero.tsx:300-316`, `@/Users/arpitsingh/Desktop/GitHub Flies/tokenproof-dashboard/src/pages/LandingPage.tsx:350-363`, `@/Users/arpitsingh/Desktop/GitHub Flies/tokenproof-dashboard/src/components/ModernNavbar.tsx:376-384`)
2. **No lead capture forms site-wide.**
3. **No analytics** — `@/Users/arpitsingh/Desktop/GitHub Flies/tokenproof-dashboard/index.html:3-21` ships with zero tracking.
4. **Dead footer links** to hash fragments (`@/Users/arpitsingh/Desktop/GitHub Flies/tokenproof-dashboard/src/components/ModernFooter.tsx:26-38`).
5. **No persona or industry pages** — every visitor sees the same generic homepage.
6. **No pricing or "contact sales" path.**
7. **No security/compliance trust page** — critical for your category.
8. **No proof layer** (no logos, no case studies, no testimonials).
9. **Single-intent CTA structure** — buyer can't self-select by intent level.
10. **Product app is public and ungated** — should be behind access/demo request for non-public workspaces (explorer can stay public).
11. **Irrelevant tech-stack section** taking up prime landing real estate (`@/Users/arpitsingh/Desktop/GitHub Flies/tokenproof-dashboard/src/pages/LandingPage.tsx:274-333`).
12. **Navbar missing `Solutions`, `Industries`, `Pricing`, `Resources`, `Company`.**
13. **No consent / cookie management** — legal risk for a compliance product.
14. **No chat, no scheduler, no exit-intent.**
15. **No thank-you pages** — breaks both UX and conversion tracking.
16. **Marketing app and product app share one shell** ([ModernNavbar](cci:1://file:///Users/arpitsingh/Desktop/GitHub%20Flies/tokenproof-dashboard/src/components/ModernNavbar.tsx:236:0-483:1) with `ModeSwitcher` + `ConnectionBadge`) — they should diverge.

---

## 10) Short answer to "how does GHL fit in"

- **Forms:** frontend forms → serverless → GHL inbound webhook → Contact/Opportunity.
- **Calendars:** `/demo`, `/book`, `/developer/api-access` use GHL round-robin calendars (embed or deep-link).
- **Pipelines:** two in GHL — Lead Lifecycle, Sales Pipeline (+ Partnerships optional).
- **Workflows:** 12 baseline automations (confirmation, reminders, nurture by persona, SLA alerts, closed-won onboarding, recycle).
- **Chat:** GHL chat widget single script in [index.html](cci:7://file:///Users/arpitsingh/Desktop/GitHub%20Flies/tokenproof-dashboard/index.html:0:0-0:0).
- **Email/SMS:** all nurture, transactional-marketing, and reminders through GHL.
- **Reporting:** GHL native dashboards + push closed-won to GA4 offline conversions for paid-ads attribution.
- **Scoring:** GHL contact score drives MQL→SQL transitions and AE auto-assignment.
- **Overflow LPs:** GHL Funnels only for time-critical campaign LPs at `/lp/*` via subdomain or reverse-proxy — not for core site.

---

## Next step (when you're ready to execute)

Tell me which of these you want to tackle first and I'll build it:

- **A.** Phase 1 foundations (GTM/GA4, consent, `/demo` + GHL webhook, `/legal/*`, footer fix) — biggest immediate lift.
- **B.** Persona routing + `/solutions/*` + intent-ladder CTAs.
- **C.** Trust layer (`/security`, `/customers`, logo bar, case study framework).
- **D.** Full navbar + landing-page rebuild per section 4.2.

I'd recommend **A → D → B → C** for maximum revenue lift per week of effort.