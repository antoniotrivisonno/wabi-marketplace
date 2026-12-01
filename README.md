# wabi (侘) — Regional Marketplace for Bonsai, Suiseki & Oriental Orchids

**wabi** is a Buycycle-inspired vertical peer-to-peer and verified nursery marketplace dedicated to classical Japanese & Oriental living arts:

- **Bonsai (`盆栽`)**: 5 progressive stages — *Araki / Yamadori*, *Nursery Stock*, *Pre-Bonsai*, *Refined Bonsai*, and *Show-Ready* masterpieces.
- **Bonsai Tools, Wire & Care (`盆栽道具・薬品`)**: Hand-forged Masakuni/Kaneshin cutters, kiln-annealed copper wire, Kinsei Jin lime sulfur, Kiyonal cut pastes, Tokoname pots, and Hard Akadama.
- **Suiseki Viewing Stones (`水石`)**: Kamogawa, Furuya, and Alpine viewing stones with custom carved *daiza*, *suiban*, and *jiita* boards (100% mineral customs-exempt globally).
- **Oriental Orchids (`東洋蘭・富貴蘭`)**: Registered Samurai *Fūkiran* (*Neofinetia falcata*), *Shunran* & *Kanran* Cymbidiums, and gilded openwork *Nishikibachi* pots.

## Key Marketplace Features

- **Regional Phytosanitary Bio-Zone Scoping**: Country & currency switcher (`🇺🇸 US / USD`, `🇪🇺 EU / EUR`, `🇯🇵 JP / JPY`, `🇬🇧 UK / GBP`) prioritizing domestic trees & orchids alongside globally customs-exempt Suiseki and forged tools.
- **Buycycle-Style Two-Leg Specialized Packaging**:
  - **Wabi Crate™ (S / M / L)** for Bonsai (Pot-Lock™ foam collar + 96h Hydro-Moss™ root wrap)
  - **Wabi Stone Vault™** for Suiseki (dual-chamber stone & carved *daiza* isolation)
  - **Wabi Ran-Pod™** for Oriental Orchids (silicone waist-lock *Nishikibachi* cloche)
  - **Wabi Workshop Pack™** for Forged Tools, Wire & Caustic Jin Liquids (magnetic blade guards + UN leak-sealed pouch)
- **Complete Multi-View Storefront**: Homepage with mega-menus & 3 art hubs, dedicated Category Hub pages, faceted Shop catalog with live Market Summary & price table, Product Detail Page with Price Analysis gauge & translation toggle, Buyer Protection, interactive Fee & Payout Calculator, How It Works, Wishlist drawer, Seller Chat, Offer & Escrow Checkout modals, and a 4-step Sell Wizard.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Cloud Hosting (Zero Self-Host)

Built with **React + Vite + Tailwind CSS v4 + Lucide Icons** for rapid prototyping (`npm run build` outputs to `dist/`).

## Team Collaboration, Architecture & Agent Directives

See **[`AGENTS.md`](AGENTS.md)** for the full engineering and product directives — including:
- Modular folder split plan for multi-person collaboration (and migration path to **Next.js App Router + TypeScript + Vercel**)
- Managed backend stack (**Supabase Postgres + Drizzle ORM**, **Cloudflare R2 + UploadThing**, **Stripe Connect / OPP** with legal payment wording caveats, **Supabase Realtime**, **Sendcloud / Shippo**, **Resend**)
- Non-negotiable coding rules (integer cents for money, `JSONB` `attributes`, direct-to-storage photo uploads, webhook-driven order state) and the 3-phase build roadmap.

