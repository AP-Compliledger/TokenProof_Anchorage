
Let me explore more of the codebase to understand the full structure, including any existing forms, contact pages, or lead capture mechanisms.





Now I have a comprehensive understanding of the TokenProof website. Let me update the plan and provide a detailed analysis.

---

# Enterprise Sales Funnel Analysis: Canton Dev Fund → TokenProof Mapping

## Part 1: Canton Development Fund Proposal — Sales Funnel Anatomy

The Canton proposal is a **masterclass in B2B/enterprise sales funnel design**. Let me break down its structure:

### **Funnel Stage Mapping**

| **Stage** | **Canton Element** | **Purpose** |
|-----------|-------------------|-------------|
| **TOFU (Awareness)** | Title, Labels, Status Badge, Abstract | Instant credibility + categorization |
| **MOFU (Interest)** | Motivation, Gap Analysis Table, Strategic Alignment | Problem articulation + urgency creation |
| **MOFU (Consideration)** | Specification, Architecture Diagrams, Code Samples | Technical validation + proof of capability |
| **BOFU (Decision)** | Milestones, Risk Management, Acceptance Criteria | De-risking + clear deliverables |
| **BOFU (Action)** | Funding Request, Rationale, Sustainability | Clear ask + ROI justification |

### **Key Sales Funnel Elements in Canton Proposal**

1. **Authority Signals**
   - Status badge ("Draft — Submitted")
   - Champion designation
   - Label taxonomy (derivatives-infrastructure, margin-primitives)

2. **Problem-Solution Framework**
   - Infrastructure Gap Table (Current Reality vs CCDI Solution)
   - "Why This Is the Right Moment" section
   - Strategic alignment with existing investments

3. **Technical Credibility**
   - ASCII architecture diagrams
   - Daml code samples
   - Layer responsibility tables

4. **Risk Mitigation**
   - Comprehensive risk matrix with mitigations
   - Stress testing commitments
   - Acceptance criteria checklist

5. **Clear Commercial Structure**
   - Milestone-based funding (40%/40%/20%)
   - Timeline (14 weeks)
   - Budget allocation breakdown

6. **Social Proof & Ecosystem Fit**
   - References to Goldman Sachs DAP, Broadridge DLR
   - Comparison tables (vs Hyperliquid/EVM)
   - Integration with approved Canton investments

---

## Part 2: TokenProof Website — Current State Analysis

### **What TokenProof Has**

| **Component** | **File** | **Status** |
|--------------|----------|------------|
| Hero Section | `@/src/components/Hero.tsx` | ✅ Strong (WebGL animation, CTAs) |
| Features Grid | `@/src/pages/LandingPage.tsx:44-122` | ✅ Good (6 feature cards) |
| Status Framework | `@/src/pages/LandingPage.tsx:127-180` | ✅ Good (3-tier system) |
| Use Cases | `@/src/pages/LandingPage.tsx:183-271` | ✅ Good (Issuers/Regulators/Investors) |
| Tech Stack | `@/src/pages/LandingPage.tsx:274-333` | ⚠️ Weak (developer-focused, not buyer-focused) |
| CTA Section | `@/src/pages/LandingPage.tsx:335-367` | ⚠️ Weak (no lead capture) |
| Footer | `@/src/components/ModernFooter.tsx` | ⚠️ Missing contact form, newsletter |
| Navigation | `@/src/components/ModernNavbar.tsx` | ✅ Good structure |

### **Critical Gaps for Enterprise Sales Funnel**

| **Missing Element** | **Impact** | **Priority** |
|--------------------|-----------|--------------|
| **Lead Capture Forms** | No way to collect enterprise leads | 🔴 Critical |
| **Pricing/Plans Page** | No commercial clarity | 🔴 Critical |
| **Demo Request Flow** | No conversion mechanism | 🔴 Critical |
| **Case Studies/Social Proof** | No trust signals | 🔴 Critical |
| **ROI Calculator** | No value quantification | 🟡 High |
| **Comparison Tables** | No competitive positioning | 🟡 High |
| **FAQ Section** | No objection handling | 🟡 High |
| **Newsletter/Blog** | No nurturing mechanism | 🟡 High |
| **Contact Page** | Only email link in footer | 🟠 Medium |
| **About/Team Page** | No company credibility | 🟠 Medium |

---

## Part 3: GoHighLevel Integration Strategy

### **GoHighLevel Capabilities for TokenProof**

| **GHL Feature** | **TokenProof Use Case** | **Integration Method** |
|----------------|------------------------|----------------------|
| **Funnels** | Demo request, pricing inquiry, contact | Embed or redirect |
| **Forms** | Lead capture, newsletter signup | Embed via iframe/JS |
| **CRM** | Lead management, pipeline tracking | Backend sync |
| **Email Automation** | Nurture sequences, onboarding | Triggered by form submissions |
| **Calendars** | Demo scheduling | Embed Calendly-style widget |
| **Surveys** | Qualification questionnaires | Embed or popup |
| **Workflows** | Lead scoring, assignment | Backend automation |

### **Integration Architecture**

```
┌─────────────────────────────────────────────────────────────────┐
│                    TOKENPROOF WEBSITE                           │
│   ┌───────────────┐  ┌───────────────┐  ┌───────────────────┐  │
│   │  Landing Page │  │  Pricing Page │  │  Demo Request     │  │
│   │  (Hero + CTA) │  │  (Plans)      │  │  Page             │  │
│   └───────┬───────┘  └───────┬───────┘  └─────────┬─────────┘  │
└───────────┼──────────────────┼────────────────────┼─────────────┘
            │                  │                    │
            ▼                  ▼                    ▼
┌─────────────────────────────────────────────────────────────────┐
│                    GOHIGHLEVEL                                  │
│   ┌───────────────┐  ┌───────────────┐  ┌───────────────────┐  │
│   │  Lead Forms   │  │  Funnel Pages │  │  Calendar Booking │  │
│   │  (Embedded)   │  │  (Redirect)   │  │  (Embedded)       │  │
│   └───────┬───────┘  └───────┬───────┘  └─────────┬─────────┘  │
│           │                  │                    │             │
│           ▼                  ▼                    ▼             │
│   ┌─────────────────────────────────────────────────────────┐  │
│   │                    CRM + AUTOMATION                      │  │
│   │  • Lead scoring    • Email sequences    • Pipeline       │  │
│   │  • Tag assignment  • SMS follow-up      • Reporting      │  │
│   └─────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Part 4: Recommended Enterprise Sales Funnel Structure

### **New Pages/Components Needed**

| **Page** | **Purpose** | **GHL Integration** |
|----------|-------------|---------------------|
| `/pricing` | Pricing tiers, enterprise contact | Form embed for "Contact Sales" |
| `/demo` | Demo request with qualification | Full GHL funnel or embedded form |
| `/contact` | General inquiries | GHL form embed |
| `/case-studies` | Social proof | None (static content) |
| `/about` | Company credibility | None (static content) |
| `/resources` | Blog/guides hub | Newsletter signup form |
| `/enterprise` | Enterprise-specific landing | GHL funnel for enterprise leads |

### **Landing Page Enhancements**

1. **Hero Section Updates**
   - Add "Request Demo" CTA alongside existing CTAs
   - Add trust badges (e.g., "Trusted by X institutions")

2. **New Social Proof Section**
   - Logo carousel of partners/clients
   - Testimonial cards
   - Stats (e.g., "500+ tokens verified")

3. **New Comparison Section** (Canton-style)
   - TokenProof vs Manual Compliance
   - TokenProof vs Competitors

4. **New FAQ Section**
   - Accordion with common questions
   - Objection handling

5. **New Newsletter Section**
   - Email capture before footer
   - GHL form integration

6. **Footer Enhancements**
   - Add contact form
   - Add social links
   - Add newsletter signup

---

## Part 5: Implementation Roadmap

### **Phase 1: Core Lead Capture (Week 1-2)**
- [ ] Create `/contact` page with GHL form embed
- [ ] Create `/demo` page with GHL booking calendar
- [ ] Add "Request Demo" CTA to Hero
- [ ] Add newsletter signup to footer

### **Phase 2: Commercial Pages (Week 2-3)**
- [ ] Create `/pricing` page with tiers
- [ ] Create `/enterprise` landing page
- [ ] Add "Contact Sales" forms with GHL

### **Phase 3: Trust Building (Week 3-4)**
- [ ] Create `/case-studies` page
- [ ] Create `/about` page
- [ ] Add social proof section to landing
- [ ] Add comparison tables

### **Phase 4: Nurturing Infrastructure (Week 4-5)**
- [ ] Create `/resources` or `/blog` hub
- [ ] Set up GHL email automation sequences
- [ ] Add FAQ section to landing page

---

## Part 6: GHL Form Embed Code Pattern

For embedding GoHighLevel forms in React:

```tsx
// Example GHL Form Embed Component
interface GHLFormProps {
  formId: string;
  className?: string;
}

export function GHLForm({ formId, className }: GHLFormProps) {
  return (
    <div className={className}>
      <iframe
        src={`https://link.yourdomain.com/widget/form/${formId}`}
        style={{ width: '100%', height: '500px', border: 'none' }}
        scrolling="no"
        title="Contact Form"
      />
    </div>
  );
}

// Or using GHL's JavaScript embed
useEffect(() => {
  const script = document.createElement('script');
  script.src = 'https://link.yourdomain.com/js/form_embed.js';
  script.async = true;
  document.body.appendChild(script);
  return () => document.body.removeChild(script);
}, []);
```

---

## Summary

**TokenProof currently has a strong product showcase but lacks enterprise sales infrastructure.** The Canton proposal demonstrates how to structure content for B2B decision-makers with:

1. **Clear problem articulation** (gap tables)
2. **Technical credibility** (architecture, code)
3. **Risk mitigation** (acceptance criteria)
4. **Commercial clarity** (pricing, milestones)
5. **Social proof** (ecosystem alignment)

**Next steps:** Would you like me to start implementing specific components? I can begin with:
- **Option A:** Create the `/contact` page with GHL form placeholder
- **Option B:** Create the `/pricing` page structure
- **Option C:** Create the `/demo` page with booking flow
- **Option D:** Enhance the landing page with missing sections (social proof, FAQ, newsletter)

---

# TokenProof Enterprise Sales Funnel — Comprehensive Implementation Plan

## Executive Summary

TokenProof currently operates as a **product dashboard** rather than a **sales-driven platform**. The website effectively demonstrates technical capability but fails to capture, nurture, or convert enterprise leads. This plan details every frontend deficiency, the exact GoHighLevel configuration required, and a phased implementation strategy.

---

# SECTION 1: FRONTEND AUDIT — WHAT'S WRONG

## 1.1 Landing Page Issues (`@/src/pages/LandingPage.tsx`)

### **Hero Section** (Lines 29)
```
Current: Hero component with "Explore Verification" and "View Dashboard" CTAs
```

| **Problem** | **Impact** | **Fix Required** |
|-------------|-----------|------------------|
| No lead capture CTA | Visitors leave without converting | Add "Request Demo" or "Get Started" button |
| No trust indicators | No credibility signals | Add "Trusted by X institutions" or logo bar |
| Generic value prop | Doesn't speak to buyer pain | Rewrite to address compliance cost/risk |

### **Features Section** (Lines 31-124)
```
Current: 6 feature cards (Protocol Monitoring, Token Passport, etc.)
```

| **Problem** | **Impact** | **Fix Required** |
|-------------|-----------|------------------|
| Feature-focused, not benefit-focused | Doesn't answer "what's in it for me?" | Rewrite headlines as outcomes |
| No differentiation | Looks like any compliance tool | Add "Only TokenProof offers..." callouts |
| No CTAs within cards | Dead-end content | Add "Learn more →" links to detailed pages |

### **Compliance Status Section** (Lines 126-180)
```
Current: Three-tier status system (Certified/Conditional/Revoked)
```

| **Problem** | **Impact** | **Fix Required** |
|-------------|-----------|------------------|
| Educational but not actionable | Doesn't drive conversion | Add "See how your tokens score" CTA |
| No connection to buyer journey | Feels like documentation | Frame as "What status do your tokens have?" |

### **Use Cases Section** (Lines 182-271)
```
Current: For Issuers / For Regulators / For Investors
```

| **Problem** | **Impact** | **Fix Required** |
|-------------|-----------|------------------|
| No social proof per segment | Claims without evidence | Add testimonial per use case |
| No segment-specific CTAs | One-size-fits-all approach | Add "Talk to our Issuer team" etc. |
| No case study links | No proof of results | Link to detailed case studies |

### **Tech Stack Section** (Lines 274-333)
```
Current: Frontend/UI/Data/Blockchain technology listing
```

| **Problem** | **Impact** | **Fix Required** |
|-------------|-----------|------------------|
| **WRONG AUDIENCE** | Enterprise buyers don't care about React/Vite | Remove or move to /developers page |
| Developer-focused | Alienates business decision-makers | Replace with "Enterprise Infrastructure" section |
| No security/compliance certifications | Missing trust signals | Add SOC2, audit badges, security commitments |

### **CTA Section** (Lines 335-367)
```
Current: "Ready to Get Started?" with Dashboard and API links
```

| **Problem** | **Impact** | **Fix Required** |
|-------------|-----------|------------------|
| No lead capture | Zero conversion mechanism | Add email capture or demo request form |
| Links to existing pages | Doesn't create urgency | Add "Schedule a Demo" with calendar |
| No value proposition | Generic "get started" | Add specific offer (free trial, consultation) |

### **Missing Sections Entirely**

| **Section** | **Why Critical** | **Canton Equivalent** |
|-------------|-----------------|----------------------|
| **Social Proof** | No logos, testimonials, stats | "Goldman Sachs DAP, Broadridge DLR, Versana" |
| **Comparison Table** | No competitive positioning | "Canton Advantage Over Alternatives" table |
| **FAQ** | No objection handling | Risk Management section |
| **Pricing Preview** | No commercial clarity | Funding/Milestone breakdown |
| **Newsletter Signup** | No nurturing mechanism | N/A (proposal format) |
| **ROI/Value Calculator** | No quantified value | Budget Rationale section |

---

## 1.2 Navigation Issues (`@/src/components/ModernNavbar.tsx`)

### **Current Navigation Structure**
```
Protocol → Dashboard, Passport, Timeline, Network
Tools → Explorer, Governance, API Docs, Submit Proof
Explorer (direct link)
```

| **Problem** | **Impact** | **Fix Required** |
|-------------|-----------|------------------|
| No "Pricing" link | Buyers can't find commercial info | Add Pricing to main nav |
| No "Contact" or "Demo" | No conversion path in nav | Add prominent CTA button |
| No "Solutions" or "Use Cases" | Can't navigate by buyer type | Add Solutions dropdown |
| No "Resources" | No content marketing hub | Add Resources dropdown |
| "Tools" is developer-focused | Confuses enterprise buyers | Rename or restructure |

### **Recommended Navigation Structure**
```
Solutions → For Issuers, For Regulators, For Investors, Enterprise
Product → Dashboard, Passport, Explorer, Network, Timeline
Resources → Documentation, API, Case Studies, Blog
Pricing (direct link)
[Request Demo] (CTA button)
```

---

## 1.3 Footer Issues (`@/src/components/ModernFooter.tsx`)

### **Current Footer Structure**
```
Protocol: Dashboard, Passport, Timeline, Network
Tools: Explorer, Governance, API Docs, Submit Proof
Company: About, Documentation, Compliance, Security
Legal: Privacy, Terms, Cookies
Contact: mailto link only
```

| **Problem** | **Impact** | **Fix Required** |
|-------------|-----------|------------------|
| No newsletter signup | No email list building | Add email capture form |
| No social media links | No community building | Add Twitter/LinkedIn/Discord |
| "About" links to anchor | Page doesn't exist | Create /about page |
| No phone number | Enterprise buyers expect it | Add contact number |
| No address | Reduces trust | Add company address |

---

## 1.4 Missing Pages

| **Page** | **Current State** | **Business Impact** |
|----------|------------------|---------------------|
| `/pricing` | ❌ Does not exist | Buyers can't self-qualify |
| `/contact` | ❌ Does not exist | No inquiry mechanism |
| `/demo` | ❌ Does not exist | No conversion path |
| `/about` | ❌ Does not exist | No company credibility |
| `/case-studies` | ❌ Does not exist | No social proof |
| `/enterprise` | ❌ Does not exist | No enterprise landing |
| `/solutions/issuers` | ❌ Does not exist | No segment-specific content |
| `/solutions/regulators` | ❌ Does not exist | No segment-specific content |
| `/solutions/investors` | ❌ Does not exist | No segment-specific content |
| `/resources` or `/blog` | ❌ Does not exist | No content marketing |

---

## 1.5 Routes File Issues (`@/src/routes.tsx`)

### **Current Routes**
```tsx
<Route path="/" element={<LandingPage />} />
<Route path="/protocol" element={<Dashboard />} />
<Route path="/proofs" element={<Proofs />} />
<Route path="/decision" element={<DecisionPage />} />
<Route path="/passport" element={<PassportPage />} />
<Route path="/explorer" element={<ExplorerPage />} />
<Route path="/timeline" element={<TimelinePage />} />
<Route path="/network" element={<NetworkPage />} />
<Route path="/governance" element={<GovernancePage />} />
<Route path="/api" element={<ApiDocsPage />} />
<Route path="/submit-proof" element={<SubmitProofPage />} />
```

### **Missing Routes for Sales Funnel**
```tsx
// Sales/Conversion Routes
<Route path="/pricing" element={<PricingPage />} />
<Route path="/contact" element={<ContactPage />} />
<Route path="/demo" element={<DemoPage />} />
<Route path="/enterprise" element={<EnterprisePage />} />

// Trust/Credibility Routes
<Route path="/about" element={<AboutPage />} />
<Route path="/case-studies" element={<CaseStudiesPage />} />
<Route path="/case-studies/:slug" element={<CaseStudyDetailPage />} />

// Segment-Specific Routes
<Route path="/solutions/issuers" element={<IssuersPage />} />
<Route path="/solutions/regulators" element={<RegulatorsPage />} />
<Route path="/solutions/investors" element={<InvestorsPage />} />

// Content Marketing Routes
<Route path="/resources" element={<ResourcesPage />} />
<Route path="/blog" element={<BlogPage />} />
<Route path="/blog/:slug" element={<BlogPostPage />} />
```

---

# SECTION 2: GOHIGHLEVEL CONFIGURATION

## 2.1 GHL Account Structure

### **Sub-Account Setup**
```
Location Name: TokenProof
Website: tokenproof.io
Industry: SaaS / FinTech / Compliance
Timezone: [Your timezone]
```

### **Pipeline Configuration**

| **Pipeline** | **Stages** | **Purpose** |
|--------------|-----------|-------------|
| **Inbound Leads** | New → Contacted → Qualified → Demo Scheduled → Demo Completed → Proposal Sent → Closed Won/Lost | Main sales pipeline |
| **Enterprise Deals** | Discovery → Technical Review → Security Review → Legal → Procurement → Closed | Enterprise-specific |
| **Nurture** | Subscribed → Engaged → MQL → SQL | Newsletter/content leads |

### **Tags to Create**

| **Tag Category** | **Tags** |
|-----------------|----------|
| **Source** | website-contact, website-demo, website-pricing, website-newsletter, website-enterprise |
| **Segment** | issuer, regulator, investor, developer, enterprise |
| **Interest** | compliance-monitoring, token-passport, api-integration, full-platform |
| **Stage** | cold, warm, hot, customer |
| **Size** | smb, mid-market, enterprise |

---

## 2.2 Forms to Create in GHL

### **Form 1: Contact Form**
```
Name: TokenProof Contact Form
Fields:
  - First Name (required)
  - Last Name (required)
  - Work Email (required)
  - Company Name (required)
  - Phone (optional)
  - Message (required, textarea)
  - How did you hear about us? (dropdown)

Actions:
  - Add to Pipeline: Inbound Leads → New
  - Add Tag: website-contact
  - Send Email: Contact Confirmation
  - Internal Notification: sales@compliledger.com
```

### **Form 2: Demo Request Form**
```
Name: TokenProof Demo Request
Fields:
  - First Name (required)
  - Last Name (required)
  - Work Email (required)
  - Company Name (required)
  - Job Title (required)
  - Company Size (dropdown: 1-10, 11-50, 51-200, 201-1000, 1000+)
  - I am a... (dropdown: Token Issuer, Regulator, Investor, Developer, Other)
  - What's your primary use case? (textarea)
  - Preferred Demo Time (calendar picker)

Actions:
  - Add to Pipeline: Inbound Leads → Demo Scheduled
  - Add Tags: website-demo, [segment from dropdown]
  - Send Email: Demo Confirmation with calendar invite
  - Create Calendar Event
  - Internal Notification: sales@compliledger.com
```

### **Form 3: Pricing Inquiry Form**
```
Name: TokenProof Pricing Inquiry
Fields:
  - First Name (required)
  - Last Name (required)
  - Work Email (required)
  - Company Name (required)
  - Number of Tokens to Monitor (dropdown: 1-10, 11-50, 51-200, 200+)
  - Current Compliance Process (dropdown: Manual, Partial Automation, Looking to Start)
  - Budget Range (dropdown: <$1k/mo, $1-5k/mo, $5-10k/mo, $10k+/mo, Not Sure)
  - Additional Requirements (textarea)

Actions:
  - Add to Pipeline: Inbound Leads → Qualified
  - Add Tags: website-pricing, [size based on tokens]
  - Send Email: Pricing Follow-up
  - Internal Notification: sales@compliledger.com
```

### **Form 4: Newsletter Signup**
```
Name: TokenProof Newsletter
Fields:
  - Email (required)
  - First Name (optional)

Actions:
  - Add to Pipeline: Nurture → Subscribed
  - Add Tag: website-newsletter
  - Send Email: Welcome to TokenProof Newsletter
  - Add to Email Campaign: Newsletter Sequence
```

### **Form 5: Enterprise Contact Form**
```
Name: TokenProof Enterprise Inquiry
Fields:
  - First Name (required)
  - Last Name (required)
  - Work Email (required)
  - Company Name (required)
  - Job Title (required)
  - Company Size (dropdown: 201-1000, 1001-5000, 5000+)
  - Annual Token Volume (dropdown)
  - Compliance Requirements (multi-select: SOC2, ISO27001, GDPR, SEC, MiCA, Other)
  - Current Infrastructure (textarea)
  - Timeline (dropdown: Immediate, 1-3 months, 3-6 months, 6+ months)

Actions:
  - Add to Pipeline: Enterprise Deals → Discovery
  - Add Tags: website-enterprise, enterprise
  - Send Email: Enterprise Inquiry Confirmation
  - Internal Notification: enterprise@compliledger.com
  - Assign to: Enterprise Sales Rep
```

---

## 2.3 Email Automations to Create

### **Automation 1: Demo Request Follow-up**
```
Trigger: Form Submitted → Demo Request Form
Sequence:
  Day 0: Confirmation email with calendar link
  Day 1: "Looking forward to our call" + resource link
  Day 3 (if no-show): Reschedule email
  Day 7 (if no-show): Final follow-up
```

### **Automation 2: Pricing Inquiry Nurture**
```
Trigger: Form Submitted → Pricing Inquiry Form
Sequence:
  Day 0: "Thanks for your interest" + pricing overview PDF
  Day 2: Case study relevant to their segment
  Day 5: "Any questions?" + calendar link
  Day 10: ROI calculator or comparison guide
  Day 15: Final follow-up or move to long-term nurture
```

### **Automation 3: Newsletter Welcome Sequence**
```
Trigger: Form Submitted → Newsletter Form
Sequence:
  Day 0: Welcome email + best content roundup
  Day 3: "What is TokenProof?" explainer
  Day 7: Case study
  Day 14: Product update or feature highlight
  Then: Add to regular newsletter list
```

### **Automation 4: Enterprise Qualification**
```
Trigger: Form Submitted → Enterprise Contact Form
Sequence:
  Day 0: Confirmation + "Our enterprise team will reach out within 24 hours"
  Day 0: Internal task created for enterprise rep
  Day 1: If no contact made → reminder to rep
  Day 3: If no response from lead → follow-up email
```

---

## 2.4 Calendar Configuration

### **Calendar 1: Demo Calls**
```
Name: TokenProof Demo
Duration: 30 minutes
Availability: Mon-Fri, 9am-5pm [timezone]
Buffer: 15 minutes between calls
Meeting Link: Zoom/Google Meet integration
Confirmation: Send calendar invite + Zoom link
Reminder: 24 hours before, 1 hour before
```

### **Calendar 2: Enterprise Discovery Calls**
```
Name: Enterprise Discovery
Duration: 45 minutes
Availability: Mon-Fri, 10am-4pm [timezone]
Buffer: 30 minutes between calls
Assigned to: Enterprise sales rep
Meeting Link: Zoom integration
```

---

## 2.5 GHL Embed Codes for Website

### **Form Embed (iframe method)**
```html
<!-- Contact Form -->
<iframe
  src="https://link.compliledger.com/widget/form/CONTACT_FORM_ID"
  style="width:100%;height:500px;border:none;border-radius:8px"
  id="ghl-contact-form"
  data-layout="{'id':'INLINE'}"
  data-trigger-type="alwaysShow"
  data-trigger-value=""
  data-activation-type="alwaysActivated"
  data-activation-value=""
  data-deactivation-type="neverDeactivate"
  data-deactivation-value=""
  data-form-name="Contact Form"
  data-height="500"
  data-layout-iframe-id="ghl-contact-form"
  data-form-id="CONTACT_FORM_ID"
  title="Contact Form"
></iframe>
<script src="https://link.compliledger.com/js/form_embed.js"></script>
```

### **Calendar Embed**
```html
<!-- Demo Calendar -->
<iframe
  src="https://link.compliledger.com/widget/booking/CALENDAR_ID"
  style="width:100%;height:700px;border:none;border-radius:8px"
  scrolling="no"
  id="ghl-calendar"
></iframe>
<script src="https://link.compliledger.com/js/form_embed.js"></script>
```

### **React Component Pattern**
```tsx
// src/components/GHLForm.tsx
import { useEffect, useRef } from 'react';

interface GHLFormProps {
  formId: string;
  height?: number;
  className?: string;
}

export function GHLForm({ formId, height = 500, className }: GHLFormProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load GHL embed script
    const script = document.createElement('script');
    script.src = 'https://link.compliledger.com/js/form_embed.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div ref={containerRef} className={className}>
      <iframe
        src={`https://link.compliledger.com/widget/form/${formId}`}
        style={{
          width: '100%',
          height: `${height}px`,
          border: 'none',
          borderRadius: '8px',
        }}
        title="Form"
      />
    </div>
  );
}

// src/components/GHLCalendar.tsx
interface GHLCalendarProps {
  calendarId: string;
  height?: number;
  className?: string;
}

export function GHLCalendar({ calendarId, height = 700, className }: GHLCalendarProps) {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://link.compliledger.com/js/form_embed.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div className={className}>
      <iframe
        src={`https://link.compliledger.com/widget/booking/${calendarId}`}
        style={{
          width: '100%',
          height: `${height}px`,
          border: 'none',
          borderRadius: '8px',
        }}
        scrolling="no"
        title="Book a Demo"
      />
    </div>
  );
}
```

---

# SECTION 3: PAGE-BY-PAGE IMPLEMENTATION SPECS

## 3.1 Pricing Page (`/pricing`)

### **Structure**
```
┌─────────────────────────────────────────────────────────────────┐
│  HERO: "Simple, Transparent Pricing"                            │
│  Subhead: "Choose the plan that fits your compliance needs"     │
├─────────────────────────────────────────────────────────────────┤
│  TOGGLE: Monthly / Annual (20% savings)                         │
├─────────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐ │
│  │   STARTER   │  │    PRO      │  │      ENTERPRISE         │ │
│  │   $X/mo     │  │   $X/mo     │  │    Custom Pricing       │ │
│  │             │  │  POPULAR    │  │                         │ │
│  │  • Feature  │  │  • Feature  │  │  • Everything in Pro    │ │
│  │  • Feature  │  │  • Feature  │  │  • Dedicated support    │ │
│  │  • Feature  │  │  • Feature  │  │  • Custom integrations  │ │
│  │             │  │             │  │  • SLA guarantee        │ │
│  │ [Get Start] │  │ [Get Start] │  │  [Contact Sales]        │ │
│  └─────────────┘  └─────────────┘  └─────────────────────────┘ │
├─────────────────────────────────────────────────────────────────┤
│  FEATURE COMPARISON TABLE                                       │
│  ┌──────────────────┬─────────┬─────────┬────────────────────┐ │
│  │ Feature          │ Starter │ Pro     │ Enterprise         │ │
│  ├──────────────────┼─────────┼─────────┼────────────────────┤ │
│  │ Tokens monitored │ 10      │ 100     │ Unlimited          │ │
│  │ API calls/month  │ 1,000   │ 50,000  │ Unlimited          │ │
│  │ Users            │ 2       │ 10      │ Unlimited          │ │
│  │ Support          │ Email   │ Priority│ Dedicated          │ │
│  │ ...              │ ...     │ ...     │ ...                │ │
│  └──────────────────┴─────────┴─────────┴────────────────────┘ │
├─────────────────────────────────────────────────────────────────┤
│  FAQ SECTION (Accordion)                                        │
│  • What's included in each plan?                                │
│  • Can I change plans later?                                    │
│  • Do you offer discounts for startups?                         │
│  • What payment methods do you accept?                          │
├─────────────────────────────────────────────────────────────────┤
│  CTA: "Not sure which plan? Talk to our team"                   │
│  [Schedule a Call] → GHL Calendar                               │
└─────────────────────────────────────────────────────────────────┘
```

### **GHL Integration Points**
- "Contact Sales" button → Opens modal with Enterprise Contact Form
- "Schedule a Call" → Embeds GHL Calendar
- Form submissions → Tagged as `website-pricing`

---

## 3.2 Contact Page (`/contact`)

### **Structure**
```
┌─────────────────────────────────────────────────────────────────┐
│  HERO: "Get in Touch"                                           │
│  Subhead: "We'd love to hear from you"                          │
├─────────────────────────────────────────────────────────────────┤
│  ┌─────────────────────────┐  ┌───────────────────────────────┐│
│  │     CONTACT FORM        │  │      CONTACT INFO             ││
│  │     (GHL Embed)         │  │                               ││
│  │                         │  │  📧 contact@compliledger.com  ││
│  │  First Name             │  │  📞 +1 (XXX) XXX-XXXX         ││
│  │  Last Name              │  │  📍 Address                   ││
│  │  Work Email             │  │                               ││
│  │  Company                │  │  ─────────────────────────    ││
│  │  Message                │  │                               ││
│  │                         │  │  QUICK LINKS                  ││
│  │  [Send Message]         │  │  • Schedule a Demo            ││
│  │                         │  │  • View Pricing               ││
│  └─────────────────────────┘  │  • API Documentation          ││
│                               └───────────────────────────────┘│
├─────────────────────────────────────────────────────────────────┤
│  MAP (optional) or OFFICE LOCATIONS                             │
└─────────────────────────────────────────────────────────────────┘
```

### **GHL Integration Points**
- Contact form → GHL Contact Form embed
- Form submissions → Tagged as `website-contact`, added to Inbound Leads pipeline

---

## 3.3 Demo Page (`/demo`)

### **Structure**
```
┌─────────────────────────────────────────────────────────────────┐
│  HERO: "See TokenProof in Action"                               │
│  Subhead: "Book a personalized demo with our team"              │
├─────────────────────────────────────────────────────────────────┤
│  ┌─────────────────────────┐  ┌───────────────────────────────┐│
│  │   QUALIFICATION FORM    │  │      WHAT TO EXPECT           ││
│  │   (GHL Embed)           │  │                               ││
│  │                         │  │  ✓ 30-minute personalized     ││
│  │  First Name             │  │    walkthrough                ││
│  │  Last Name              │  │                               ││
│  │  Work Email             │  │  ✓ See how TokenProof works   ││
│  │  Company                │  │    for your use case          ││
│  │  Job Title              │  │                               ││
│  │  Company Size           │  │  ✓ Get answers to your        ││
│  │  I am a...              │  │    questions                  ││
│  │  Use Case               │  │                               ││
│  │                         │  │  ✓ No commitment required     ││
│  │  [Book My Demo]         │  │                               ││
│  └─────────────────────────┘  └───────────────────────────────┘│
├─────────────────────────────────────────────────────────────────┤
│  SOCIAL PROOF: "Trusted by compliance teams at..."              │
│  [Logo] [Logo] [Logo] [Logo]                                    │
├─────────────────────────────────────────────────────────────────┤
│  TESTIMONIAL CAROUSEL                                           │
│  "TokenProof reduced our compliance overhead by 60%..."         │
└─────────────────────────────────────────────────────────────────┘
```

### **GHL Integration Points**
- Demo request form → GHL Demo Request Form
- After form submission → Redirect to GHL Calendar for time selection
- Or: Two-step process (form first, then calendar on same page)

---

## 3.4 Landing Page Enhancements (`/`)

### **New Sections to Add**

#### **Section: Social Proof (after Hero)**
```
┌─────────────────────────────────────────────────────────────────┐
│  "Trusted by leading institutions"                              │
│  [Logo] [Logo] [Logo] [Logo] [Logo] [Logo]                      │
│                                                                  │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐             │
│  │    500+     │  │    $2B+     │  │    99.9%    │             │
│  │   Tokens    │  │   Assets    │  │   Uptime    │             │
│  │  Verified   │  │  Monitored  │  │             │             │
│  └─────────────┘  └─────────────┘  └─────────────┘             │
└─────────────────────────────────────────────────────────────────┘
```

#### **Section: Comparison Table (after Use Cases)**
```
┌─────────────────────────────────────────────────────────────────┐
│  "Why TokenProof?"                                              │
│  ┌──────────────────────┬────────────────┬────────────────────┐│
│  │                      │ Manual Process │ TokenProof         ││
│  ├──────────────────────┼────────────────┼────────────────────┤│
│  │ Compliance Time      │ Days/Weeks     │ Minutes            ││
│  │ Audit Trail          │ Spreadsheets   │ Blockchain-anchored││
│  │ Real-time Monitoring │ ✗              │ ✓                  ││
│  │ Multi-jurisdiction   │ Complex        │ Built-in           ││
│  │ Cost                 │ High (manual)  │ Predictable        ││
│  └──────────────────────┴────────────────┴────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

#### **Section: FAQ (before CTA)**
```
┌─────────────────────────────────────────────────────────────────┐
│  "Frequently Asked Questions"                                   │
│                                                                  │
│  ▼ What types of tokens does TokenProof support?                │
│    TokenProof supports all Algorand Standard Assets (ASAs)...   │
│                                                                  │
│  ▶ How does blockchain anchoring work?                          │
│  ▶ Is TokenProof compliant with [regulation]?                   │
│  ▶ How long does integration take?                              │
│  ▶ What support do you offer?                                   │
└─────────────────────────────────────────────────────────────────┘
```

#### **Section: Newsletter (before Footer)**
```
┌─────────────────────────────────────────────────────────────────┐
│  "Stay Updated"                                                 │
│  Get the latest on tokenized asset compliance                   │
│                                                                  │
│  [Email input] [Subscribe]  ← GHL Newsletter Form               │
│                                                                  │
│  Join 1,000+ compliance professionals                           │
└─────────────────────────────────────────────────────────────────┘
```

#### **CTA Section Enhancement**
```
Current:
  "Ready to Get Started?"
  [View Dashboard] [API Documentation]

Enhanced:
  "Ready to Transform Your Compliance Workflow?"
  [Request a Demo] [View Pricing] [Talk to Sales]

  Or: Embedded GHL form for quick lead capture
```

---

# SECTION 4: IMPLEMENTATION PRIORITY MATRIX

| **Priority** | **Item** | **Effort** | **Impact** | **GHL Dependency** |
|-------------|----------|-----------|-----------|-------------------|
| 🔴 P0 | Contact Page + Form | Low | High | Yes |
| 🔴 P0 | Demo Page + Calendar | Medium | High | Yes |
| 🔴 P0 | Hero CTA Update | Low | High | No |
| 🟡 P1 | Pricing Page | Medium | High | Yes (Contact Sales) |
| 🟡 P1 | Newsletter Section | Low | Medium | Yes |
| 🟡 P1 | Footer Enhancement | Low | Medium | Yes |
| 🟡 P1 | Social Proof Section | Low | High | No |
| 🟢 P2 | FAQ Section | Low | Medium | No |
| 🟢 P2 | Comparison Table | Low | Medium | No |
| 🟢 P2 | About Page | Medium | Medium | No |
| 🟢 P2 | Case Studies Page | High | High | No |
| 🔵 P3 | Segment Landing Pages | High | Medium | Yes |
| 🔵 P3 | Enterprise Page | Medium | High | Yes |
| 🔵 P3 | Resources/Blog Hub | High | Medium | Yes |

---

# SECTION 5: GHL SETUP CHECKLIST

## Before Website Implementation

- [ ] Create GHL sub-account for TokenProof
- [ ] Configure custom domain (link.compliledger.com or forms.tokenproof.io)
- [ ] Set up SMTP for email sending
- [ ] Create sales pipeline with stages
- [ ] Create tag taxonomy
- [ ] Build Contact Form
- [ ] Build Demo Request Form
- [ ] Build Pricing Inquiry Form
- [ ] Build Newsletter Form
- [ ] Build Enterprise Contact Form
- [ ] Configure Demo Calendar
- [ ] Set up email templates (confirmation, follow-up, etc.)
- [ ] Create automation workflows
- [ ] Test all forms and automations
- [ ] Get embed codes for each form/calendar

## After Website Implementation

- [ ] Test form submissions from each page
- [ ] Verify leads appear in CRM with correct tags
- [ ] Verify automation sequences trigger correctly
- [ ] Test calendar booking flow
- [ ] Set up conversion tracking (if using analytics)
- [ ] Train sales team on new lead flow

---

# SECTION 6: METRICS TO TRACK

| **Metric** | **Source** | **Target** |
|-----------|-----------|-----------|
| Form submission rate | GHL | >3% of page visitors |
| Demo booking rate | GHL | >50% of demo form submissions |
| Demo show rate | GHL | >80% |
| Lead-to-opportunity rate | GHL | >20% |
| Time to first contact | GHL | <24 hours |
| Email open rate | GHL | >40% |
| Email click rate | GHL | >10% |
| Newsletter signup rate | GHL | >2% of visitors |

---

# Summary

This plan provides a complete roadmap for transforming TokenProof from a product dashboard into an enterprise sales machine. The key changes are:

1. **Frontend:** Add missing pages (pricing, contact, demo, about, case studies), enhance landing page with social proof/FAQ/newsletter, restructure navigation for buyers
2. **GoHighLevel:** Configure CRM, build 5 forms, set up calendar, create automation sequences, embed on website
3. **Process:** Establish lead flow from website → GHL → sales team with proper tagging and automation

When you're ready to implement, we can start with the highest-impact items: Contact page, Demo page, and Hero CTA updates.