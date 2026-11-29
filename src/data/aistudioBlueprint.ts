export const AISTUDIO_REBUILD_PROMPT = `Build the complete full-stack corporate web application for Averon Workforce Inc. (React 19 + Vite + Tailwind CSS v4 + Express TypeScript backend on port 3000) with the following exact architecture and design:

1. Brand Identity, Palette & Typography:
- Company Name: Averon Workforce Inc.
- Tagline: "Connecting Talent. Coordinating Opportunities. Building a Global Workforce."
- Palette: Midnight Navy (#071426 / #0B1B36) + Mineral Ivory (#F6F8FC) + Crisp White surfaces (#FFFFFF) + Electric Azure accent (#0284C7 / #0EA5E9). Zero dark/orange gradients, zero pill badge clusters.
- Typography: Plus Jakarta Sans (headings) + DM Sans (body) via Google Fonts, monospace tabular numerals for references and metrics.
- Subtle CSS motion (page fade, Ken Burns hero photo reveal, interactive card lift) respecting prefers-reduced-motion.
- All logos (/logo_round.png, /averpay_logo.png, /logo.png), leadership portraits (/team/*), and studio photography live locally under /public and /src/assets/images/.

2. Pages & Navigation (Hash-routed SPA with Dynamic SEO Head Manager):
- Navbar with brand crest + 6 nav links (Home, About, Services, Projects, AverPay, Contact) + primary "Join Workforce" CTA.
- Dynamic per-page <title>, <meta name="description">, OpenGraph, Twitter cards, and canonical tags managed via src/components/SeoHelmet.tsx and src/data/seoMetadata.ts.
- Home (src/pages/HomePage.tsx): Executive midnight hero, 3-column operational strip, asymmetric value grid ("Zero Unpaid Bidding Wars", "Dedicated Project Coordinators", "Seamless AverPay Settlement"), 4-step member journey, Human Coordination showcase, Professional Insights section, AverPay integration showcase (with zero external URLs), FAQ preview, and final CTA.
- Professional Insights (src/components/ProfessionalInsightsSection.tsx): Displays coordinator-verified testimonials fetched from GET /api/insights (zero fabricated names or stats; shows transparent verification policy when empty), interactive coordination-area filter tabs, and a "Share Your Insight" modal submitting to POST /api/insights.
- About (src/pages/AboutPage.tsx): Mission, vision, operating blueprint, and 4-member Leadership Team (Henry Bridge, Sarah Mitchell, David Vance, Marcus Reid).
- Services (src/pages/ServicesPage.tsx): 7 core workforce services with editorial numbering and deliverables.
- Projects & Operational Stages (src/pages/ProjectsPage.tsx): 7-stage project lifecycle from Opportunity Sourcing to Payment Processing via AverPay.
- Join Our Workforce (src/pages/JoinPage.tsx): Freelance application form with native <select> populated by 194 strictly alphabetized countries (src/data/countries.ts), compulsory PDF CV drag-and-drop upload (<= 5 MB), side-by-side JPG/PNG/WebP passport photo upload (<= 3 MB) with live preview and acceptance-only privacy notice, immediate toast + confirmation modal with copyable Reference ID, submitting JSON/base64 payloads to POST /api/applications.
- AverPay & Member Access (AverPayPage.tsx, MemberAccessPage.tsx): Dedicated internal payment platform overview and private contractor orientation (no external AverPay URLs).
- Contact (src/pages/ContactPage.tsx): Division 01 Corporate Administration (info.averonworkforce.inc@gmail.com) and Division 02 Recruitment Division displaying recruitment.averonworkforce@mail.com while backend routes recruitment notifications to recruiter.averon@outlook.com + info.averonworkforce.inc@gmail.com.
- FAQ & Legal Pages (FAQPage.tsx, LegalPage.tsx): Categorized FAQs + Privacy Policy, Terms & Conditions, Recruitment Disclaimer, and Cookie Notice.
- Hidden Submissions & Review Desk (/#admin, excluded from public footer links and robots-tagged noindex): Masked administrator login unlocking Applications (with decrypted CV PDF download & passport photo preview), Inquiries, Insights verification moderation (Verify & Publish / Pending / Archive), CSV export, and full project ZIP archive download.

3. Backend Server (server.ts):
- Express server on port 3000 serving Vite middleware in dev and static /dist in production.
- POST /api/applications validates %PDF headers and image MIME/extensions, encrypts uploaded attachments with AES-256-GCM into data/uploads/, persists encrypted JSON records to data/submissions.json, and dispatches notifications + attachments via Resend/webhook/FormSubmit.
- POST /api/inquiries routes corporate and recruitment inquiries.
- GET /api/insights & POST /api/insights manage verified freelancer testimonials without leaking private emails.
- All /api/admin/* endpoints enforce HMAC-SHA256 signed 30-minute Bearer sessions issued by rate-limited POST /api/admin/login (with 5-attempt IP brute-force lockout, immediate /api/admin/logout revocation, no-store cache headers, and optional ADMIN_ACCESS_CODE environment override).`;
