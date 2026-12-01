# AGENTS.md — Engineering Directives, Architecture & Roadmap for `wabi`

> **Purpose:** This file is the single source of truth for AI coding agents and human teammates collaborating on **wabi** (`antoniotrivisonno/wabi-marketplace`). Read this before making architectural, schema, payment, or UI changes.

---

## 1. Product Vision & Scope

**wabi (侘)** is a regional peer-to-peer and verified-nursery marketplace modeled on the clean, high-trust UX architecture of **Buycycle.com**, adapted for classical Japanese & Oriental living arts:

1. **Bonsai (`盆栽`)** — 5 progressive development stages: *Araki / Yamadori*, *Nursery Stock*, *Pre-Bonsai*, *Refined Bonsai*, and *Show-Ready* masterpieces.
2. **Bonsai Tools, Wire & Care (`盆栽道具・針金・薬品`)** — Hand-forged cutters/shears (Masakuni, Kiku, Kaneshin), kiln-annealed copper & aluminum wire, Kinsei Jin lime sulfur, Kiyonal cut pastes, artisan pots, and substrates (Hard Akadama, Kanuma, Kiryu).
3. **Suiseki Viewing Stones (`水石`)** — Natural mountain/waterfall/figurative river stones and custom carved *daiza*, *suiban*, and *jiita* (100% mineral customs-exempt globally).
4. **Oriental Orchids (`東洋蘭・富貴蘭`)** — Registered *Fūkiran* (*Neofinetia falcata*), *Shunran* & *Kanran* Cymbidiums, *Chōseiran*, and gilded openwork *Nishikibachi* pots.

### Core Differentiators
- **Regional Bio-Zone Scoping:** Living plants (Bonsai & Orchids) default to the user's country / phytosanitary zone (`US`, `EU`, `JP`, `UK`) to prevent customs soil seizures; mineral Suiseki and hardware Tools/Wire can trade globally.
- **Two-Leg Specialized Packaging (Buycycle-Style):** Platform-supplied protective packaging dispatched to sellers upon sale:
  - **Wabi Crate™ (S / M / L):** Pot-Lock™ foam collar + 96h Hydro-Moss™ wrap for Bonsai.
  - **Wabi Stone Vault™:** Dual-chamber EVA case separating heavy Suiseki stones from fragile hand-carved wooden *daiza*.
  - **Wabi Ran-Pod™:** Waist-lock cloche suspending tall *Nishikibachi* orchid pots & exposed aerial roots.
  - **Wabi Workshop Pack™:** Magnetic blade guards + UN leak-sealed secondary containment pouch for caustic Jin lime sulfur.
- **Generic-to-Niche Separation:** Keep universal marketplace mechanics (auth, listings, search, offers, chat, protected checkout, reviews) decoupled from niche config (`MARKETPLACE_CONFIG` + flexible `JSONB` `attributes`), so domain details stay easy to evolve.

---

## 2. Target Technology Stack (Zero Self-Hosting)

The current prototype in this repo runs on **Vite + React + Tailwind CSS v4 + Lucide Icons** for rapid iteration. For production and multi-person collaboration, the target stack is **all-TypeScript, fully managed cloud services** deployed on **Vercel**:

| Layer | Primary Target Choice | Approved Alternative | Rationale / Directive |
| :--- | :--- | :--- | :--- |
| **Frontend Framework** | **Next.js (App Router) + TypeScript + Tailwind CSS v4** | Current Vite + React prototype (migrate in Phase 1) | Server Components for SEO-friendly listing pages, App Router Server Actions & Route Handlers, automatic Vercel PR previews. |
| **UI & Icons** | **Tailwind CSS v4 + `lucide-react` + `shadcn/ui`** | — | Maintain clean, professional Buycycle-inspired spacing, typography, and component discipline. Never reuse third-party trademarks, logos, or scraped assets. |
| **Database & ORM** | **PostgreSQL (Supabase) + Drizzle ORM** | Neon Postgres + Drizzle | Strict relational tables for orders/offers/payouts + `JSONB` `attributes` column for discipline-specific specs. Drizzle has zero serverless cold-start overhead and clean PR-reviewable SQL migrations. |
| **Authentication** | **Supabase Auth** | Better Auth (if on Neon) / Clerk | Shares one session system with Postgres RLS & Realtime. Low-friction browsing/signup; trigger full KYC only on first listing publish or first payout request. |
| **Image Uploads & CDN** | **Cloudflare R2 + UploadThing** (or presigned S3 URLs) | Supabase Storage / Cloudinary | Marketplaces are image-heavy (4+ photos/listing). R2 has **\$0 egress fees**. Direct-to-storage uploads avoid Vercel's ~4.5 MB API body limit. |
| **Search & Facets** | **PostgreSQL indexed filters + `pg_trgm`** (MVP: 0–2k listings) $\rightarrow$ **Meilisearch** (Scale) | Algolia / Typesense | Sync filters to URL query params (`/shop?category=...&maxPrice=...`). Defer separate search cluster until catalog scale justifies it. |
| **Protected Payments** | **Stripe Connect (Delayed Payouts / Separate Charges & Transfers)** | **Online Payment Platform (OPP)** (EU native escrow + dispute mediation) | Handles seller KYC, Buyer Protection fee splits, held-funds delivery window (48–72h inspection), and automated payouts. |
| **Shipping Labels** | **Sendcloud** (EU) / **Shippo** (Global) | EasyPost | Automates Leg-1 (empty Wabi Crate $\rightarrow$ Seller) and Leg-2 (Seller $\rightarrow$ Buyer priority courier) labels + tracking webhooks. |
| **Chat & Live Offers** | **Supabase Realtime** | Pusher / Ably | Powers Seller Chat drawer and real-time Make-an-Offer counter-offers directly from Postgres changes. |
| **Transactional Emails** | **Resend + React Email** | Postmark | Offer alerts, Wabi Crate dispatch notifications, delivery inspection reminders, and payout confirmations. |

---

## 3. Non-Negotiable Engineering & Legal Directives

Agents and contributors **MUST** enforce these rules across all PRs:

1. **Money Representation (Integer Cents Only):**
   - Always store prices, shipping costs, Buyer Protection fees, and commissions as **integer minor units / cents** (e.g., `price_cents: 45000` for €450.00). **Never** use floating-point numbers for money calculations or DB columns.
2. **Polymorphic Listing Schema (`JSONB` Attributes):**
   - Core relational columns: `id`, `seller_id`, `region_code`, `category`, `subcategory`, `title`, `price_cents`, `currency`, `condition`, `delivery_mode`, `crate_tier`, `status`.
   - Discipline-specific specs live in `attributes JSONB` (e.g., `species`, `age_years`, `height_cm`, `nebari_cm`, `pot_kiln` for Bonsai; `river_origin`, `daiza_wood` for Suiseki; `variegation`, `root_tip_color` for Fūkiran; `steel_grade`, `wire_gauge_mm`, `hazmat_class` for Tools & Care).
3. **Ordered Multi-Photo Storage & Direct Uploads:**
   - **Never** upload image binaries through Next.js API routes / Server Actions (Vercel's ~4.5 MB serverless body limit will break mobile photos). Always use presigned direct-to-storage uploads (UploadThing / Cloudflare R2).
   - Store photos in an ordered `listing_images` table (`listing_id`, `url`, `position`, `angle_label`) where `position = 1` is the card cover and `1..4` drive the PDP gallery and lightbox.
4. **Payment Wording & Legal Compliance ("Escrow" Caveat):**
   - **Stripe Connect does NOT offer legally licensed "escrow accounts"** — it provides held funds / delayed payouts.
   - **Directive:** In production UI copy and Terms of Service, avoid claiming Stripe is a licensed escrow account. Use accurate wording such as **"Protected Payment"** or **"Buyer Protection — funds held until delivery confirmation"** (unless operating on an EU-licensed escrow provider like OPP).
   - Account for **EU DAC7** seller tax reporting thresholds when operating in Europe.
5. **Webhook-Driven Order State (Never Trust Client Redirects):**
   - All payment/order state transitions (`paid`, `funds_held`, `disputed`, `released`) **MUST** be updated exclusively from verified server-side payment/courier webhooks (`payment_intent.succeeded`, `charge.dispute.created`, carrier `delivered`), never from client-side success redirect URLs.
6. **Original Assets & IP Hygiene:**
   - Never scrape or reuse Buycycle (or any third party's) logos, trademarks, photos, or copyrighted copy. Only use original **wabi** branding, copy, and photography.

---

## 4. Target Modular Folder Structure (For Multi-Person Collaboration)

> **Immediate Priority:** The current prototype lives in a single file ([`src/App.jsx`](src/App.jsx)) for fast iteration. Before multiple friends begin parallel feature work, split the codebase along these module boundaries to prevent Git merge conflicts:

```text
wabi-marketplace/
├── AGENTS.md                       # Coding rules, stack & roadmap for teammates & AI agents
├── .env.example                    # Template of required env vars (NEVER commit .env.local)
├── src/
│   ├── config/
│   │   └── marketplace.ts          # MARKETPLACE_CONFIG (categories, hubs, fee rules, regions, crates)
│   ├── data/
│   │   └── mockListings.ts         # Typed mock listings & shared domain interfaces
│   ├── app/                        # Next.js App Router routes (upon migration from Vite)
│   │   ├── layout.tsx              # Root layout, Header, Footer, global region/wishlist provider
│   │   ├── page.tsx                # Homepage (Hero, 3 Art Hubs, Newly Listed, Workshop Banner, High Demand)
│   │   ├── hub/[slug]/page.tsx     # Dedicated Art Hubs (Bonsai, Suiseki, Orchids, Tools & Care)
│   │   ├── shop/page.tsx           # URL-synced filterable catalog & live Market Summary table
│   │   ├── listing/[id]/page.tsx   # 2-column PDP (Gallery, Price Gauge, Delivery/Crate Toggle, Seller)
│   │   └── info/[slug]/page.tsx    # Buyer Protection, Fees Calculator, How It Works
│   ├── components/
│   │   ├── layout/                 # Header, MegaMenu, RegionSwitcher, SearchBar, Footer
│   │   ├── catalog/                # ProductCard, FilterSidebar, MarketSummaryTable
│   │   ├── pdp/                    # PhotoGallery, PriceAnalysisGauge, DeliveryCrateToggle
│   │   └── modals/                 # SellWizardModal, OfferModal, CheckoutModal, SellerChatDrawer, WishlistDrawer
│   └── db/                         # Drizzle schema, migrations, and server queries (Phase 1+)
```

---

## 5. Team & Git Workflow Conventions

- **Package Manager:** Standardize on **`npm`** (only commit `package-lock.json`; do not mix `pnpm`/`yarn` lockfiles).
- **Branching & PRs:** Protect `main` with Pull Request reviews and no force-pushes. Always branch off `main` using one branch per task (e.g., `feat/split-components`, `feat/supabase-drizzle-schema`, `feat/stripe-connect-checkout`).
- **PR Previews:** Connect this repository to **Vercel** so every Pull Request gets an automatic live preview URL for visual QA before merging.
- **Secrets Hygiene:** Never commit `.env` or `.env.local`. Keep `.env.example` updated with placeholder variable names whenever a new service is added.

---

## 6. Three-Phase Build Roadmap

### Phase 1 — Modularization & Core Marketplace (Weeks 1–2)
- Split monolithic [`src/App.jsx`](src/App.jsx) into modular folders (and migrate to **Next.js App Router + TypeScript** if moving off Vite).
- Set up **Supabase** (PostgreSQL + Auth) + **Drizzle ORM** schema (`users`, `listings`, `listing_images`, `wishlists`) with integer cents and `JSONB` `attributes`.
- Wire **UploadThing + Cloudflare R2** for direct-to-storage multi-photo uploads in the 4-Step Sell Wizard.
- Connect real listing creation, Wishlist persistence, and PostgreSQL + `pg_trgm` URL-synced filtering in ShopView.

### Phase 2 — Offers, Realtime Chat & Protected Checkout (Weeks 3–4)
- Integrate **Stripe Connect** (Test Mode) with Separate Charges & Transfers / delayed payouts (or **OPP** for EU-first launch) + verified webhook handlers.
- Update UI copy to **"Protected Payment / Buyer Protection — funds held until delivery confirmation"** (replacing generic "escrow" wording for Stripe compliance).
- Wire **Supabase Realtime** for the Seller Chat drawer and Make-an-Offer counter-offer negotiation flow.
- Connect **Resend + React Email** for offer, sale, shipping, and payout notifications.

### Phase 3 — Two-Leg Wabi Crate™ Logistics, Search Scale & Launch (Pre-Launch)
- Integrate **Sendcloud** (EU) / **Shippo** (Global) API for automated Leg-1 (empty Wabi Crate / Stone Vault / Ran-Pod $\rightarrow$ Seller) and Leg-2 (Seller $\rightarrow$ Buyer express courier) shipping labels & delivery webhooks.
- Enforce regional Geo-IP bio-zone routing (`US`, `EU`, `JP`, `UK`) and phytosanitary badges at the Edge.
- Drop in **Meilisearch** once catalog volume grows beyond 2,000 listings for sub-50ms typo-tolerant search and live facet counts.
