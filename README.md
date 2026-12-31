# TechSahayata

Personal Tech Lab & Interactive Platform Showcase built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## Key Routes

| Route | Description |
| --- | --- |
| `/` | Main showcase landing page with interactive neural core constellation |
| `/platforms` | Full modular platform suite (HRMS, School ERP, Travel CRM, Dental, Gym, Baethak, ToolSahayata, etc.) |
| `/platforms/websites` | Interactive web & UI builds gallery with live previews & lightbox |
| `/about` | Lab architecture, engineering stack matrix, and interactive node graph |
| `/connect` | Conversational quick-note & walkthrough request interface |
| `/privacy` | Zero-tracker privacy policy & interactive data lifecycle |
| `/terms` | Lab usage notes & interactive sandbox boundary checker |
| `/faqs` | Frequently asked questions about the platforms and stack |

## SEO, Social Sharing & Brand Discoverability

### Social Share Preview & Logo Setup (WhatsApp, LinkedIn, X, Slack, Google)

When any TechSahayata URL is shared on WhatsApp, LinkedIn, X (Twitter), Slack, or Discord, platforms read **Open Graph (`og:*`)**, **Twitter Cards (`twitter:*`)**, and **App Icons** from `src/app/layout.tsx` and route metadata:

- **Default Social Share Banner (`1200×630` px)**:
  - Add `src/app/opengraph-image.png` (and `twitter-image.png`, or `public/assets/og-share.png`) featuring the TechSahayata logo (`public/assets/techsahayata-logo.png` / `techsahayata-mark.png`), headline, and high-contrast branding so every shared link shows a rich card instead of a blank preview.
  - Configure global fallback `openGraph` (`type: "website"`, `siteName: "TechSahayata"`, `locale: "en_IN"`, `images`) and `twitter` (`card: "summary_large_image"`) in `src/app/layout.tsx` with `metadataBase`.
- **Route-Specific Share Images**:
  - Override `openGraph.images` and `twitter.images` on flagship pages (e.g. `/assets/hrms/share.jpg` on `/platforms/hrms-portal`, and custom `1200×630` cards for `/platforms/toolsahayata`, `/platforms/school-management-system`, `/platforms/travel-management-crm`, etc.).
- **Favicons, App Icons & Google Search Logo**:
  - `src/app/favicon.ico` & `src/app/icon.png` *(present)* — browser tab & Google Search result favicon.
  - `src/app/apple-icon.png` *(recommended, `180×180`)* — iOS Safari / Apple share sheet icon.
  - `src/app/manifest.ts` *(recommended)* — PWA/mobile metadata (`name`, `short_name`, `theme_color`, `192×192` & `512×512` icons).
  - **Organization JSON-LD Logo**: Include `"logo": "https://<domain>/assets/techsahayata-logo.png"` in `Organization` schema on `/` so search engines associate the official brand logo with the domain.

### Current SEO Foundation (Audited Across All 26 Routes)

- **Root Metadata & Viewport** (`src/app/layout.tsx`): Global `title`, `description`, `viewport`, and `lang="en"` configured via Next.js App Router Metadata API (`metadataBase` not yet set).
- **Reference Implementation** (`/platforms/hrms-portal`): Currently the **only** route with full SEO (`metadata`, `openGraph`, `twitter`, `alternates.canonical`, and `application/ld+json`).
- **Partial Metadata (10 routes)**: `/about`, `/connect`, `/platforms`, `/platforms/[slug]` (`generateMetadata`), `/platforms/fx-financial-tools`, `/platforms/school-management-system`, `/platforms/toolsahayata`, `/platforms/travel-management-crm`, `/platforms/vendorflow`, `/platforms/workflow-approval-management` have `title`/`description`, but are missing `openGraph`, `twitter`, `canonical`, and `JSON-LD`.
- **Missing Route Metadata (6 Server routes)**: `/`, `/contact`, `/demo`, `/ondc`, `/security`, `/platforms/vaom` rely on root fallback and need route-specific `metadata`.
- **Client Component Routes (9 `"use client"` routes)**: `/faqs`, `/privacy`, `/terms`, `/platforms/applications`, `/platforms/expense`, `/platforms/ocr`, `/platforms/pry`, `/platforms/rpa-automation`, `/platforms/websites` cannot export `metadata` directly—each needs a `layout.tsx` or Server Component wrapper to export `metadata`.
- **Font & Rendering**: `next/font/google` (`Inter`, `Outfit`, `JetBrains_Mono`) with `antialiased` rendering to minimize layout shift (CLS).

### Page-by-Page SEO Audit & Action Plan

#### 1. Core, Company & Legal Pages

| Route | Type | Current SEO | Required SEO Additions |
| --- | --- | --- | --- |
| `/` | Server | Root fallback only | Custom `title`, `description`, `canonical`, `OG`/`Twitter`, `Organization` + `WebSite` JSON-LD |
| `/about` | Server | `metadata` only | `canonical`, `OG`/`Twitter`, `AboutPage` JSON-LD |
| `/connect` | Server | `metadata` only | `canonical`, `OG`/`Twitter`, `ContactPage` JSON-LD |
| `/contact` | Server | None | `metadata` (`title`, `description`), `canonical`, `OG`/`Twitter`, `ContactPage` JSON-LD |
| `/demo` | Server | None | `metadata` (`title`, `description`), `canonical`, `OG`/`Twitter` |
| `/ondc` | Server | None | `metadata` (`title`, `description`), `canonical`, `OG`/`Twitter`, ONDC keywords |
| `/faqs` | Client | None (`"use client"`) | Add `src/app/faqs/layout.tsx` (or Server wrapper) with `metadata`, `canonical`, `OG`/`Twitter`, `FAQPage` JSON-LD |
| `/privacy` | Client | None (`"use client"`) | Add `src/app/privacy/layout.tsx` with `metadata`, `canonical`, `OG`/`Twitter` |
| `/security` | Server | None | `metadata` (`title`, `description`), `canonical`, `OG`/`Twitter` |
| `/terms` | Client | None (`"use client"`) | Add `src/app/terms/layout.tsx` with `metadata`, `canonical`, `OG`/`Twitter` |

#### 2. Platform Hub & Dedicated Platform Pages

| Route | Type | Current SEO | Required SEO Additions |
| --- | --- | --- | --- |
| `/platforms` | Server | `metadata` only | `canonical`, `OG`/`Twitter`, `CollectionPage` JSON-LD |
| `/platforms/hrms-portal` | Server | **Full** (`Meta`, `OG`, `Twitter`, `Canonical`, `JSON-LD`) | Keep as template for other platform pages |
| `/platforms/school-management-system` | Server | `metadata` only | `canonical`, `OG`/`Twitter`, `SoftwareApplication` JSON-LD |
| `/platforms/travel-management-crm` | Server | `metadata` only | `canonical`, `OG`/`Twitter`, `SoftwareApplication` JSON-LD |
| `/platforms/toolsahayata` | Server | `metadata` only | `canonical`, `OG`/`Twitter`, `SoftwareApplication` JSON-LD |
| `/platforms/vendorflow` | Server | `metadata` only | `canonical`, `OG`/`Twitter`, `SoftwareApplication` JSON-LD |
| `/platforms/workflow-approval-management` | Server | `metadata` only | `canonical`, `OG`/`Twitter`, `SoftwareApplication` JSON-LD |
| `/platforms/fx-financial-tools` | Server | `metadata` only | `canonical`, `OG`/`Twitter`, `SoftwareApplication` JSON-LD |
| `/platforms/vaom` | Server | None | `metadata` (`title`, `description`), `canonical`, `OG`/`Twitter`, `SoftwareApplication` JSON-LD |
| `/platforms/applications` | Client | None (`"use client"`) | Add `layout.tsx` (or Server wrapper) with `metadata`, `canonical`, `OG`/`Twitter` |
| `/platforms/expense` | Client | None (`"use client"`) | Add `layout.tsx` with `metadata`, `canonical`, `OG`/`Twitter`, `SoftwareApplication` JSON-LD |
| `/platforms/ocr` | Client | None (`"use client"`) | Add `layout.tsx` with `metadata`, `canonical`, `OG`/`Twitter`, `SoftwareApplication` JSON-LD |
| `/platforms/pry` | Client | None (`"use client"`) | Add `layout.tsx` with `metadata`, `canonical`, `OG`/`Twitter`, `SoftwareApplication` JSON-LD |
| `/platforms/rpa-automation` | Client | None (`"use client"`) | Add `layout.tsx` with `metadata`, `canonical`, `OG`/`Twitter`, `SoftwareApplication` JSON-LD |
| `/platforms/websites` | Client | None (`"use client"`) | Add `layout.tsx` with `metadata`, `canonical`, `OG`/`Twitter`, `CollectionPage` JSON-LD |

#### 3. Dynamic Platform Routes (`/platforms/[slug]`)

- **File**: `src/app/platforms/[slug]/page.tsx` (uses `generateMetadata`, currently missing `openGraph`, `twitter`, `canonical`, and `SoftwareApplication` JSON-LD).
- **Slugs in `src/app/platforms/productsData.ts`** (ensure each resolves cleanly in `sitemap.ts` and has unique `OG`/`canonical`):
  - `docpulse-ai`, `opsgrid`, `ecommerce-platform`, `dental-management-system`, `baethak`, `lms`, `gym-management-system` (plus dedicated-route slugs: `vendorflow`, `school-management-system`, `workflow-approval-management`, `travel-management-crm`, `toolsahayata`, `fx-financial-tools`, `hrms-portal`).

### Technical SEO Checklist

- [ ] **Metadata Base & Canonicals**: Set `metadataBase` in `src/app/layout.tsx` and `alternates.canonical` on all 26 routes to prevent duplicate URL indexing.
- [ ] **Robots & Sitemap**: Add `src/app/robots.ts` and `src/app/sitemap.ts` covering all static routes and dynamic `/platforms/[slug]` entries.
- [ ] **Open Graph & Twitter Cards**: Ensure every public route has unique `title`, `description`, and `1200×630` OG/Twitter preview images.
- [ ] **Structured Data (JSON-LD)**:
  - `Organization` & `WebSite` schema on `/`
  - `SoftwareApplication` schema on `/platforms/*`
  - `FAQPage` schema on `/faqs`
- [ ] **On-Page & Core Web Vitals**:
  - One clear `<h1>` per page with logical `<h2>`–`<h3>` hierarchy
  - Descriptive `alt` attributes on all showcase/gallery images
  - Optimize media assets (`next/image`, lazy loading below the fold)

### Target Keywords & Positioning

- **Core**: `TechSahayata`, `AI-Native SaaS Platforms`, `Voice AI Automation`, `Custom Websites`
- **Platform Suite**: `HRMS Portal`, `School ERP`, `Travel CRM`, `Dental Software`, `Gym Management`, `Baethak Events`, `ToolSahayata`, `BusinessSahayata`

### Post-Deploy SEO & Share Preview Verification

1. Run `npm run build` locally to verify all metadata, icons, and routes compile cleanly.
2. Submit `/sitemap.xml` in **Google Search Console** and inspect `/` + `/platforms/*` indexing.
3. Validate structured data (`Organization`, `SoftwareApplication`, `FAQPage`) with **Google Rich Results Test**.
4. Test live link previews (logo + title + description + `1200×630` card) using:
   - **Open Graph / Meta Debugger** (`opengraph.xyz`)
   - **LinkedIn Post Inspector**
   - **X (Twitter) Card Validator** & a live **WhatsApp** test message.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build & Deploy

```bash
npm run build
git add -A
git commit -m "Update TechSahayata site"
git push origin master
```
