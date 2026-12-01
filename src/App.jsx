import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  Heart,
  SlidersHorizontal,
  X,
  Check,
  ShieldCheck,
  Truck,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  ArrowRight,
  Star,
  MapPin,
  CheckCircle2,
  MessageSquare,
  Lock,
  Trash2,
  Share2,
  Send,
  Clock,
  ZoomIn,
  Globe,
  Menu,
  Flame,
  Info,
  Sparkles,
  Languages,
  AlertCircle,
  Calculator,
  Calendar,
  Ruler,
  Layers,
  Settings,
  Box,
  Tag,
  Camera,
} from 'lucide-react';

// ============================================================================
// 1. TOP-LEVEL MARKETPLACE_CONFIG (Rebranded for wabi — Bonsai, Suiseki & Orchids)
// ============================================================================
const REGIONS = {
  US: {
    code: 'US',
    flag: '🇺🇸',
    label: 'United States',
    currency: 'USD',
    symbol: '$',
    rateFromEur: 1.08,
    phytoZone: 'USDA Domestic Bio-Zone',
    courier: 'FedEx Priority Overnight®',
  },
  EU: {
    code: 'EU',
    flag: '🇪🇺',
    label: 'European Union',
    currency: 'EUR',
    symbol: '€',
    rateFromEur: 1,
    phytoZone: 'EU Plant Passport Zone',
    courier: 'DHL Express Europe',
  },
  JP: {
    code: 'JP',
    flag: '🇯🇵',
    label: 'Japan',
    currency: 'JPY',
    symbol: '¥',
    rateFromEur: 164,
    phytoZone: 'MAFF Domestic Guild',
    courier: 'Yamato Special Express',
  },
  UK: {
    code: 'UK',
    flag: '🇬🇧',
    label: 'United Kingdom',
    currency: 'GBP',
    symbol: '£',
    rateFromEur: 0.85,
    phytoZone: 'DEFRA UK Mainland',
    courier: 'DPD Next-Day Fragile',
  },
};

const MARKETPLACE_CONFIG = {
  brandName: 'wabi',
  searchPlaceholder: 'Search Black Pine, Yamadori, Masakuni cutters, copper wire, Jin liquid, Suiseki, Fūkiran...',
  hero: {
    headline: 'Bonsai. Suiseki. Orchids. Sell.',
    subtitle:
      'The regional peer-to-peer and verified nursery marketplace for bonsai, forged tools & wire, suiseki viewing stones and oriental orchids — shipped in custom Wabi Crates with escrow protection.',
    primaryCta: 'Sell now',
    secondaryCta: 'How it works',
  },
  feeRules: {
    buyerProtectionRate: 0.035, // 3.5%
    buyerProtectionFlatEur: 2, // + €2
    sellerCommissionRate: 0.05, // 5%
    boostFeeEur: 15,
    defaultShippingEur: 44,
  },
  categories: [
    {
      id: 'Bonsai',
      label: 'Bonsai',
      hubId: 'bonsai',
      subcategories: [
        'Araki / Yamadori',
        'Nursery Stock',
        'Pre-Bonsai',
        'Refined Bonsai',
        'Show-Ready',
      ],
    },
    {
      id: 'Tools & Care',
      label: 'Tools & Care',
      hubId: 'tools',
      subcategories: [
        'Forged Cutters & Shears',
        'Copper & Aluminum Wire',
        'Jin Liquid & Cut Pastes',
        'Pots & Substrates',
      ],
    },
    {
      id: 'Suiseki',
      label: 'Suiseki',
      hubId: 'suiseki',
      subcategories: [
        'Sansui Mountain Stones',
        'Kuzuya & Figurative Stones',
        'Daiza, Suiban & Jiita',
      ],
    },
    {
      id: 'Orchids',
      label: 'Orchids',
      hubId: 'orchids',
      badge: 'New!',
      subcategories: [
        'Fūkiran (Neofinetia)',
        'Shunran & Kanran',
        'Chōseiran & Nishikibachi',
      ],
    },
    {
      id: 'Wabi Crates',
      label: 'Wabi Crates',
      subcategories: ['Wabi Crate S / M / L', 'Wabi Stone Vault™', 'Wabi Ran-Pod™'],
    },
    {
      id: 'More',
      label: 'More',
      subcategories: [
        'Araki / Yamadori',
        'Forged Cutters & Shears',
        'Jin Liquid & Cut Pastes',
        'Fūkiran (Neofinetia)',
      ],
    },
  ],
  hubs: {
    bonsai: {
      id: 'bonsai',
      categoryFilter: 'Bonsai',
      brandBadge: 'wabi.bonsai',
      title: 'Bonsai Hub',
      count: '1,840+ regional trees',
      heroImage: '/images/show-black-pine.jpg',
      heroHeadline: 'Bonsai from Araki to Show-Ready.',
      heroSub:
        'Browse regional trees from private collectors and verified nurseries — shipped upright in custom Pot-Lock™ Wabi Crates with 96h Hydro-Moss™.',
      shopCta: 'Shop Bonsai',
      sellBannerTitle: 'Thinning your bonsai bench?',
      sellBannerSub:
        'List in 2 minutes. When it sells, we ship an empty Wabi Crate™ and prepaid overnight label to your door.',
      subcategories: [
        'Araki / Yamadori',
        'Nursery Stock',
        'Pre-Bonsai',
        'Refined Bonsai',
        'Show-Ready',
      ],
      accentTone: 'from-[#14261C] to-[#1E3A2A]',
    },
    suiseki: {
      id: 'suiseki',
      categoryFilter: 'Suiseki',
      brandBadge: 'wabi.suiseki',
      badge: 'Global Exempt',
      title: 'Suiseki Hub',
      count: '620+ viewing stones',
      heroImage: '/images/suiseki-mountain.jpg',
      heroHeadline: 'Natural Viewing Stones & Daiza.',
      heroSub:
        'Kamogawa, Furuya and Alpine viewing stones with hand-carved rosewood daiza — 100% mineral customs-exempt and shipped in Dual-Chamber Stone Vaults™.',
      shopCta: 'Shop Suiseki',
      sellBannerTitle: 'Have a Suiseki stone or daiza to sell?',
      sellBannerSub:
        'Our Dual-Chamber Wabi Stone Vault™ isolates the heavy stone from its delicate carved daiza during transit.',
      subcategories: [
        'Sansui Mountain Stones',
        'Kuzuya & Figurative Stones',
        'Daiza, Suiban & Jiita',
      ],
      accentTone: 'from-[#18181B] to-[#27272A]',
    },
    orchids: {
      id: 'orchids',
      categoryFilter: 'Orchids',
      brandBadge: 'wabi.orchids',
      badge: 'New!',
      title: 'Oriental Orchids',
      count: '490+ Fūkiran & Shunran',
      heroImage: '/images/orchid-fukiran.jpg',
      heroHeadline: 'Classical Fūkiran & Shunran.',
      heroSub:
        'Samurai Wind Orchids (Neofinetia falcata), Japanese Spring Cymbidiums and gilded Nishikibachi pots suspended in humidity-controlled Wabi Ran-Pods™.',
      shopCta: 'Shop Orchids',
      sellBannerTitle: 'Dividing registered Fūkiran or Shunran?',
      sellBannerSub:
        'Publish once and ship safely with our silicone waist-lock Wabi Ran-Pod™ cloche.',
      subcategories: [
        'Fūkiran (Neofinetia)',
        'Shunran & Kanran',
        'Chōseiran & Nishikibachi',
      ],
      accentTone: 'from-[#1C1917] to-[#2E251F]',
    },
    tools: {
      id: 'tools',
      categoryFilter: 'Tools & Care',
      brandBadge: 'wabi.workshop',
      badge: 'Tools & Wire',
      title: 'Tools, Wire & Care',
      count: '940+ tools & supplies',
      heroImage: '/images/bonsai-tools-wire.jpg',
      heroHeadline: 'Master Steel, Copper Wire & Jin Care.',
      heroSub:
        'Forged Masakuni cutters, kiln-annealed copper wire, Kinsei Jin lime sulfur, Kiyonal wound pastes, Tokoname pots and Hard Akadama.',
      shopCta: 'Shop Tools & Care',
      sellBannerTitle: 'Selling forged tools, wire or pots?',
      sellBannerSub:
        'Customs-exempt hardware ships globally with magnetic blade guards and UN leak-sealed Jin liquid pouches.',
      subcategories: [
        'Forged Cutters & Shears',
        'Copper & Aluminum Wire',
        'Jin Liquid & Cut Pastes',
        'Pots & Substrates',
      ],
      accentTone: 'from-[#1F2421] to-[#2C3530]',
    },
  },
  brands: [
    'Pinus thunbergii (Black Pine)',
    'Juniperus chinensis (Shimpaku)',
    'Acer palmatum (Japanese Maple)',
    'Masakuni / Kaneshin Tools',
    'Kamogawa / Palombino Suiseki',
    'Neofinetia falcata (Fūkiran)',
  ],
  conditions: [
    'Show-Ready',
    'Refined / Established',
    'In-Training / Wired',
    'Raw Material / Araki',
    'New / Mint Tool',
  ],
  sizes: ['Shohin (≤25cm)', 'Chuhin (26–50cm)', 'Dai (>50cm)', 'Workshop / Standard'],
  budgets: [
    { label: 'Under €250', maxPrice: '250' },
    { label: 'Under €600', maxPrice: '600' },
    { label: 'Under €1,500', maxPrice: '1500' },
    { label: 'Under €5,000', maxPrice: '5000' },
  ],
  reviews: [
    {
      id: 'rev-1',
      title: 'The Wabi Crate Pot-Lock™ saved my Tokoname pot',
      body: 'Bought a 40-year-old Black Pine from a private collector. Wabi shipped him the empty birch-ply crate first, and the tree arrived upright with moist Akadama and zero broken needles.',
      author: 'Kenji M. · Verified Collector',
      date: '2 days ago',
    },
    {
      id: 'rev-2',
      title: 'Finally a safe way to ship Suiseki with a carved daiza',
      body: 'The Dual-Chamber Stone Vault separated the 6 kg Kamogawa stone from its delicate rosewood daiza. Escrow released automatically after I confirmed condition.',
      author: 'Matteo R. · Suiseki Collector',
      date: '5 days ago',
    },
    {
      id: 'rev-3',
      title: 'Masakuni cutters + Jin lime sulfur arrived leak-free',
      body: 'Picked up a honed Masakuni concave cutter roll and Kinsei lime sulfur concentrate. Packed with magnetic blade guards and a sealed hazmat pouch.',
      author: 'Elena S. · Verified Nursery',
      date: '1 week ago',
    },
  ],
};

// ============================================================================
// 2. INITIAL_LISTINGS (12 Curated Regional Wabi Listings with Real Photography)
// ============================================================================
const INITIAL_LISTINGS = [
  {
    id: 'lst-1',
    number: 1,
    region: 'US',
    phytoExempt: false,
    title: 'Kokufu-Lineage Japanese Black Pine (Kuro-matsu)',
    category: 'Bonsai',
    subcategory: 'Show-Ready',
    brand: 'Pinus thunbergii (Black Pine)',
    condition: 'Show-Ready',
    size: 'Dai (>50cm)',
    year: 1968,
    specA: 'Height: 64 cm · Nebari: 19 cm',
    specB: 'Antique Signed Gyozan Tokoname Pot · Wabi Crate L',
    crateName: 'Wabi Crate L (Dai Specimen Ark)',
    priceEur: 4490,
    msrpEur: 5900,
    marketAvgEur: 4950,
    location: 'Portland, OR (US)',
    shippingEur: 82,
    localPickup: true,
    favorites: 64,
    highDemand: true,
    verified: true,
    updatedAt: '1 hour ago',
    seller: {
      name: 'Cascadia Bonsai Garden (Verified Nursery)',
      rating: 5.0,
      reviews: 142,
      responseTime: '< 1 hour',
      verified: true,
      type: 'nursery',
    },
    originalLang: 'Japanese / Nursery Dossier',
    originalDescription:
      '高松産黒松（樹齢約58年）。荒皮が根元から樹冠まで均等に発達し、古渡り常滑焼鉢（行山作）に収めた展示会即戦力の一鉢。',
    description:
      'Imported from Takamatsu via USDA post-entry quarantine. Deeply fissured cork bark from nebari to apex, decandled annually for tight 1.5 cm needle density. Ships upright in a palletized Wabi Crate L with 4-point pot harness.',
    image: '/images/show-black-pine.jpg',
    photos: [
      { label: 'Photo 1 · Front Tokonoma', image: '/images/show-black-pine.jpg' },
      { label: 'Photo 2 · Wabi Crate™ System', image: '/images/wabi-crate.jpg' },
      { label: 'Photo 3 · Nebari & Bark Detail', image: '/images/show-black-pine.jpg' },
      { label: 'Photo 4 · Verification Seal', image: '/images/wabi-crate.jpg' },
    ],
  },
  {
    id: 'lst-2',
    number: 2,
    region: 'US',
    phytoExempt: false,
    title: 'High-Alpine Collected Shimpaku Juniper Araki (Yamadori)',
    category: 'Bonsai',
    subcategory: 'Araki / Yamadori',
    brand: 'Juniperus chinensis (Shimpaku)',
    condition: 'Raw Material / Araki',
    size: 'Chuhin (26–50cm)',
    year: 1916,
    specA: 'Height: 44 cm · Natural Jin & Shari Deadwood',
    specB: 'Cedar Recovery Grow-Box · Wabi Crate M',
    crateName: 'Wabi Crate M (Pot-Lock™ + Hydro-Moss™)',
    priceEur: 1315,
    msrpEur: 1850,
    marketAvgEur: 1480,
    location: 'Boulder, CO (US)',
    shippingEur: 45,
    localPickup: true,
    favorites: 51,
    highDemand: true,
    verified: true,
    updatedAt: '2 hours ago',
    seller: {
      name: 'Marcus V. (Private Collector)',
      rating: 4.9,
      reviews: 19,
      responseTime: '< 2 hours',
      verified: true,
      type: 'private',
    },
    originalLang: 'Collector Field Log',
    originalDescription:
      'USFS Permit #CO-884 mountain yamadori. 4 years established in coarse pumice/lava cedar box. Vigorous back-budding on all live veins.',
    description:
      'Legally collected alpine Shimpaku Yamadori established for 4 years in a Western Red Cedar grow box with coarse pumice and lava rock. Dramatic bleached shari and vigorous scale foliage ready for initial styling.',
    image: '/images/yamadori-shimpaku.jpg',
    photos: [
      { label: 'Photo 1 · Front Deadwood', image: '/images/yamadori-shimpaku.jpg' },
      { label: 'Photo 2 · Wabi Crate™ Packing', image: '/images/wabi-crate.jpg' },
      { label: 'Photo 3 · Live Vein Detail', image: '/images/yamadori-shimpaku.jpg' },
      { label: 'Photo 4 · Grow Box Root Health', image: '/images/wabi-crate.jpg' },
    ],
  },
  {
    id: 'lst-3',
    number: 3,
    region: 'US',
    phytoExempt: true,
    title: 'Masakuni (昌国) Black Carbon-Steel 3-Piece Cutter & Shear Roll',
    category: 'Tools & Care',
    subcategory: 'Forged Cutters & Shears',
    brand: 'Masakuni / Kaneshin Tools',
    condition: 'New / Mint Tool',
    size: 'Workshop / Standard',
    year: 2025,
    specA: 'Hitachi JIS S58C Carbon Steel · 205mm Concave + Knob + Shears',
    specB: 'Waxed Kurashiki Canvas Roll · Wabi Workshop Pack™',
    crateName: 'Wabi Workshop Pack™ (Magnetic Blade Guards)',
    priceEur: 380,
    msrpEur: 575,
    marketAvgEur: 430,
    location: 'San Francisco, CA (US)',
    shippingEur: 14,
    localPickup: true,
    favorites: 48,
    highDemand: true,
    verified: true,
    updatedAt: '3 hours ago',
    seller: {
      name: 'David K. (Private Collector)',
      rating: 5.0,
      reviews: 14,
      responseTime: '< 1 hour',
      verified: true,
      type: 'private',
    },
    originalLang: 'Japanese Forging Spec',
    originalDescription:
      '埼玉県川口市・昌国作。黒打鋼の又枝切・コブ切・盆栽鋏3点セット。倉敷帆布ロール付き。',
    description:
      'Authentic Kawaguchi-forged Masakuni black carbon-steel set: 205mm concave branch cutter, 210mm spherical knob cutter, and 180mm butterfly shears. Honed on #8000 Naniwa waterstones and wiped with Tsubaki camellia oil.',
    image: '/images/bonsai-tools-wire.jpg',
    photos: [
      { label: 'Photo 1 · Workshop Flat-Lay', image: '/images/bonsai-tools-wire.jpg' },
      { label: 'Photo 2 · Blade Alignment', image: '/images/bonsai-tools-wire.jpg' },
      { label: 'Photo 3 · Canvas Tool Roll', image: '/images/bonsai-tools-wire.jpg' },
      { label: 'Photo 4 · Verification Stamp', image: '/images/bonsai-tools-wire.jpg' },
    ],
  },
  {
    id: 'lst-4',
    number: 4,
    region: 'JP',
    phytoExempt: true,
    title: 'Kamogawa Toyama-ishi Distant Mountain & Quartz Waterfall Suiseki',
    category: 'Suiseki',
    subcategory: 'Sansui Mountain Stones',
    brand: 'Kamogawa / Palombino Suiseki',
    condition: 'Show-Ready',
    size: 'Chuhin (26–50cm)',
    year: 1984,
    specA: 'Width: 31 cm · Uncut Kamogawa River Stone (Ubu-ishi)',
    specB: 'Hand-Carved Shitan Rosewood Daiza · Wabi Stone Vault™',
    crateName: 'Wabi Stone Vault™ (Dual-Chamber Daiza Separation)',
    priceEur: 1810,
    msrpEur: 2600,
    marketAvgEur: 2050,
    location: 'Kyoto, Japan (JP)',
    shippingEur: 36,
    localPickup: true,
    favorites: 59,
    highDemand: true,
    verified: true,
    updatedAt: '4 hours ago',
    seller: {
      name: 'Kamogawa Suiseki Guild (Verified Store)',
      rating: 5.0,
      reviews: 68,
      responseTime: '< 2 hours',
      verified: true,
      type: 'nursery',
    },
    originalLang: 'Japanese Suiseki Provenance',
    originalDescription:
      '京都賀茂川産「遠山滝石」。自然の石英滝脈を持つウブ石。紫檀唐木台座・桐箱付き。植物検疫不要で世界発送可。',
    description:
      '100% natural uncut Kamogawa river stone with deep sumi-black patina nurtured over 40 years and a natural white quartz waterfall vein. Fitted to a custom rosewood daiza. 100% mineral customs-exempt worldwide.',
    image: '/images/suiseki-mountain.jpg',
    photos: [
      { label: 'Photo 1 · Tokonoma Front', image: '/images/suiseki-mountain.jpg' },
      { label: 'Photo 2 · Stone Vault™ Case', image: '/images/wabi-crate.jpg' },
      { label: 'Photo 3 · Quartz Waterfall Vein', image: '/images/suiseki-mountain.jpg' },
      { label: 'Photo 4 · Rosewood Daiza Fit', image: '/images/suiseki-mountain.jpg' },
    ],
  },
  {
    id: 'lst-5',
    number: 5,
    region: 'US',
    phytoExempt: false,
    title: 'Registered Fūkiran ‘Kinkō-nishiki’ (金広錦) in Gilded Nishikibachi',
    category: 'Orchids',
    subcategory: 'Fūkiran (Neofinetia)',
    brand: 'Neofinetia falcata (Fūkiran)',
    condition: 'Show-Ready',
    size: 'Shohin (≤25cm)',
    year: 2022,
    specA: '4 Growths · Golden Shima Variegation & Ruby Root Tips',
    specB: 'Gilded Openwork Nishikibachi Pot · Wabi Ran-Pod™',
    crateName: 'Wabi Ran-Pod™ (Waist-Lock Orchid Cloche)',
    priceEur: 575,
    msrpEur: 790,
    marketAvgEur: 630,
    location: 'Seattle, WA (US)',
    shippingEur: 22,
    localPickup: true,
    favorites: 44,
    highDemand: true,
    verified: true,
    updatedAt: '5 hours ago',
    seller: {
      name: 'Puget Sound Fūkiran (Verified Nursery)',
      rating: 5.0,
      reviews: 176,
      responseTime: '< 1 hour',
      verified: true,
      type: 'nursery',
    },
    originalLang: 'Japanese Fūkiran Registry',
    originalDescription:
      '日本富貴蘭会登録品種「金広錦」4本立ち。ルビー根・覆輪縞が美しく、金彩透かし錦鉢に水苔高植え仕立て。',
    description:
      'Authenticated Nippon Fūkiran Society division displaying bright golden leaf striping, active ruby-jewel root tips, and jasmine-scented long-spurred blossoms. Mounted on hollow A+ New Zealand sphagnum in a gilded openwork pot.',
    image: '/images/orchid-fukiran.jpg',
    photos: [
      { label: 'Photo 1 · Full Bloom & Pot', image: '/images/orchid-fukiran.jpg' },
      { label: 'Photo 2 · Ruby Root Tips', image: '/images/orchid-fukiran.jpg' },
      { label: 'Photo 3 · Nishikibachi Glaze', image: '/images/orchid-fukiran.jpg' },
      { label: 'Photo 4 · Ran-Pod™ Packaging', image: '/images/wabi-crate.jpg' },
    ],
  },
  {
    id: 'lst-6',
    number: 6,
    region: 'EU',
    phytoExempt: true,
    title: 'Deadwood & Wound Care Kit: Kinsei Jin Lime Sulfur + Kiyonal Cut Pastes',
    category: 'Tools & Care',
    subcategory: 'Jin Liquid & Cut Pastes',
    brand: 'Masakuni / Kaneshin Tools',
    condition: 'New / Mint Tool',
    size: 'Workshop / Standard',
    year: 2026,
    specA: '250ml Lime Sulfur Concentrate + Conifer & Deciduous Cut Putty',
    specB: 'UN Leak-Proof Secondary Containment Pouch · Workshop Pack™',
    crateName: 'Wabi Workshop Pack™ (Hazmat-Sealed Liquid Pouch)',
    priceEur: 72,
    msrpEur: 105,
    marketAvgEur: 84,
    location: 'Düsseldorf, Germany (EU)',
    shippingEur: 12,
    localPickup: true,
    favorites: 37,
    highDemand: true,
    verified: true,
    updatedAt: '6 hours ago',
    seller: {
      name: 'Rheinland Bonsai Kontor (Verified Store)',
      rating: 4.97,
      reviews: 412,
      responseTime: '< 1 hour',
      verified: true,
      type: 'nursery',
    },
    originalLang: 'German / Japanese Care Kit',
    originalDescription:
      'Komplettes Totholz- und Wundverschluss-Set: Kinsei Jin-Mittel (Schwefelkalk) 250ml + grüne & rote japanische Wundknete + Kiyonal.',
    description:
      'Complete deadwood preservation and pruning wound kit. Includes genuine Kinsei Lime Sulfur (Jin/Shari bleach & fungicide), Japanese conifer & deciduous rolling-callus cut putties, and Kiyonal tube in a leak-proof hazmat pouch.',
    image: '/images/bonsai-tools-wire.jpg',
    photos: [
      { label: 'Photo 1 · Jin Liquid & Putty Kit', image: '/images/bonsai-tools-wire.jpg' },
      { label: 'Photo 2 · Bottle Seal Detail', image: '/images/bonsai-tools-wire.jpg' },
      { label: 'Photo 3 · Cut Paste Tins', image: '/images/bonsai-tools-wire.jpg' },
      { label: 'Photo 4 · Hazmat Pouch', image: '/images/wabi-crate.jpg' },
    ],
  },
  {
    id: 'lst-7',
    number: 7,
    region: 'US',
    phytoExempt: false,
    title: 'Old-Bark Yama-momiji Japanese Maple in Reiho Tokoname Oval',
    category: 'Bonsai',
    subcategory: 'Refined Bonsai',
    brand: 'Acer palmatum (Japanese Maple)',
    condition: 'Refined / Established',
    size: 'Chuhin (26–50cm)',
    year: 1994,
    specA: 'Height: 41 cm · 360° Radial Surface Nebari (15 cm)',
    specB: 'Glazed Sage-Cream Reiho Oval · Wabi Crate M',
    crateName: 'Wabi Crate M (Pot-Lock™ + Hydro-Moss™)',
    priceEur: 1750,
    msrpEur: 2250,
    marketAvgEur: 1920,
    location: 'Asheville, NC (US)',
    shippingEur: 45,
    localPickup: true,
    favorites: 39,
    highDemand: false,
    verified: true,
    updatedAt: '7 hours ago',
    seller: {
      name: 'Blue Ridge Momiji Studio (Verified Nursery)',
      rating: 4.98,
      reviews: 87,
      responseTime: '< 2 hours',
      verified: true,
      type: 'nursery',
    },
    originalLang: 'Nursery Notes',
    originalDescription:
      'Seed-grown Yama-momiji with zero graft scar, 5th-order fine ramification, potted in sifted Double-Red Line Akadama.',
    description:
      'Seamless 360-degree radial surface nebari with zero graft scars and fine 5th-order winter silhouette ramification. Planted in a glazed sage-cream Tokoname oval with velvety Kyoto moss top-dressing.',
    image: '/images/refined-maple.jpg',
    photos: [
      { label: 'Photo 1 · Front Foliage', image: '/images/refined-maple.jpg' },
      { label: 'Photo 2 · Wabi Crate™ Fit', image: '/images/wabi-crate.jpg' },
      { label: 'Photo 3 · Nebari & Moss', image: '/images/refined-maple.jpg' },
      { label: 'Photo 4 · Pot Seal', image: '/images/refined-maple.jpg' },
    ],
  },
  {
    id: 'lst-8',
    number: 8,
    region: 'US',
    phytoExempt: true,
    title: 'Kiln-Annealed Japanese Copper Wire Master Bundle (1.0–5.0mm, 5 kg)',
    category: 'Tools & Care',
    subcategory: 'Copper & Aluminum Wire',
    brand: 'Masakuni / Kaneshin Tools',
    condition: 'New / Mint Tool',
    size: 'Workshop / Standard',
    year: 2026,
    specA: '5 Coils (1.0 / 2.0 / 3.0 / 4.0 / 5.0mm) · Vacuum-Annealed',
    specB: 'Includes 2 Hanks Natural Madagascan Raffia · Workshop Pack™',
    crateName: 'Wabi Workshop Pack™ (Insured Parcel)',
    priceEur: 162,
    msrpEur: 230,
    marketAvgEur: 185,
    location: 'Portland, OR (US)',
    shippingEur: 14,
    localPickup: true,
    favorites: 33,
    highDemand: false,
    verified: true,
    updatedAt: '8 hours ago',
    seller: {
      name: 'Cascadia Bonsai Garden (Verified Nursery)',
      rating: 5.0,
      reviews: 142,
      responseTime: '< 1 hour',
      verified: true,
      type: 'nursery',
    },
    originalLang: 'Workshop Spec',
    originalDescription:
      '99.9% oxygen-free dead-soft vacuum annealed copper coils for conifers. Work-hardens immediately on bend.',
    description:
      'True vacuum-kiln annealed copper wire. Applies effortlessly without bruising pine or juniper bark, then work-hardens immediately on setting for 2× the branch-holding strength of aluminum.',
    image: '/images/bonsai-tools-wire.jpg',
    photos: [
      { label: 'Photo 1 · 5-Coil Copper Bundle', image: '/images/bonsai-tools-wire.jpg' },
      { label: 'Photo 2 · Gauge Tags', image: '/images/bonsai-tools-wire.jpg' },
      { label: 'Photo 3 · Raffia Included', image: '/images/bonsai-tools-wire.jpg' },
      { label: 'Photo 4 · Shipping Pack', image: '/images/wabi-crate.jpg' },
    ],
  },
  {
    id: 'lst-9',
    number: 9,
    region: 'EU',
    phytoExempt: false,
    title: 'Centuries-Old Balearic Wild Olive (Ullastre) Yamadori',
    category: 'Bonsai',
    subcategory: 'Araki / Yamadori',
    brand: 'Juniperus chinensis (Shimpaku)',
    condition: 'Raw Material / Araki',
    size: 'Dai (>50cm)',
    year: 1846,
    specA: 'Height: 54 cm · 34 cm Gnarled Hollow Trunk Base',
    specB: 'EU Plant Passport #ES-07 · Wabi Crate L',
    crateName: 'Wabi Crate L (Dai Specimen Ark)',
    priceEur: 2540,
    msrpEur: 3400,
    marketAvgEur: 2800,
    location: 'Mallorca, Spain (EU)',
    shippingEur: 79,
    localPickup: true,
    favorites: 56,
    highDemand: true,
    verified: true,
    updatedAt: '9 hours ago',
    seller: {
      name: 'Tramuntana Yamadori (Verified Nursery)',
      rating: 4.97,
      reviews: 94,
      responseTime: '< 2 hours',
      verified: true,
      type: 'nursery',
    },
    originalLang: 'Spanish Nursery Dossier',
    originalDescription:
      'Ullastre silvestre centenario recogido con permiso agrícola en Mallorca. Madera muerta natural y hoja diminuta de 1,2 cm. Pasaporte Fitosanitario UE.',
    description:
      'Collected from limestone terraces in Mallorca with full agricultural permit and EU Plant Passport. Massive hollow cavernous trunk with natural uro formations and micro-sized wild sylvestris foliage.',
    image: '/images/yamadori-olive.jpg',
    photos: [
      { label: 'Photo 1 · Ancient Trunk Front', image: '/images/yamadori-olive.jpg' },
      { label: 'Photo 2 · Wabi Crate L', image: '/images/wabi-crate.jpg' },
      { label: 'Photo 3 · Hollow Uro Detail', image: '/images/yamadori-olive.jpg' },
      { label: 'Photo 4 · EU Plant Passport', image: '/images/yamadori-olive.jpg' },
    ],
  },
  {
    id: 'lst-10',
    number: 10,
    region: 'US',
    phytoExempt: false,
    title: 'Copper-Wired Pre-Bonsai Trident Maple (Kaede) with Fused Nebari',
    category: 'Bonsai',
    subcategory: 'Pre-Bonsai',
    brand: 'Acer palmatum (Japanese Maple)',
    condition: 'In-Training / Wired',
    size: 'Chuhin (26–50cm)',
    year: 2012,
    specA: 'Height: 36 cm · 16 cm Flaring Nebari Base',
    specB: 'Unglazed Terracotta Training Basin · Wabi Crate M',
    crateName: 'Wabi Crate M (Pot-Lock™ + Hydro-Moss™)',
    priceEur: 500,
    msrpEur: 720,
    marketAvgEur: 560,
    location: 'Sacramento, CA (US)',
    shippingEur: 45,
    localPickup: true,
    favorites: 29,
    highDemand: false,
    verified: true,
    updatedAt: '12 hours ago',
    seller: {
      name: 'Kenji T. (Private Collector)',
      rating: 4.85,
      reviews: 11,
      responseTime: '< 3 hours',
      verified: true,
      type: 'private',
    },
    originalLang: 'Collector Log',
    originalDescription:
      'Field-grown 9 years, container-trained 5 years. Primary and secondary branches wired in annealed copper.',
    description:
      'Vigorous Trident Maple in active structural refinement. Primary branches are cleanly positioned with annealed copper wire over a wide fused radial nebari.',
    image: '/images/prebonsai-trident.jpg',
    photos: [
      { label: 'Photo 1 · Front Structure', image: '/images/prebonsai-trident.jpg' },
      { label: 'Photo 2 · Copper Wiring Detail', image: '/images/prebonsai-trident.jpg' },
      { label: 'Photo 3 · Nebari Flare', image: '/images/prebonsai-trident.jpg' },
      { label: 'Photo 4 · Wabi Crate M', image: '/images/wabi-crate.jpg' },
    ],
  },
  {
    id: 'lst-11',
    number: 11,
    region: 'US',
    phytoExempt: false,
    title: 'Field-Grown Sekka Hinoki Cypress Nursery Stock Starter',
    category: 'Bonsai',
    subcategory: 'Nursery Stock',
    brand: 'Pinus thunbergii (Black Pine)',
    condition: 'Raw Material / Araki',
    size: 'Shohin (≤25cm)',
    year: 2018,
    specA: 'Height: 23 cm · 7.5 cm Flared Trunk Base',
    specB: 'Air-Prune Nursery Pot · Wabi Crate S',
    crateName: 'Wabi Crate S (Shohin Suspension Box)',
    priceEur: 152,
    msrpEur: 215,
    marketAvgEur: 175,
    location: 'Eugene, OR (US)',
    shippingEur: 26,
    localPickup: true,
    favorites: 22,
    highDemand: false,
    verified: true,
    updatedAt: '1 day ago',
    seller: {
      name: 'Willamette Conifer Works (Verified Nursery)',
      rating: 4.95,
      reviews: 310,
      responseTime: '< 2 hours',
      verified: true,
      type: 'nursery',
    },
    originalLang: 'Nursery Spec',
    originalDescription:
      'Field-grown starter stock root-pruned twice for compact radial roots. Ready for first styling.',
    description:
      'Vigorous Oregon field-grown Hinoki Cypress selected specifically for bonsai trunk taper and low-set foliage pads. Ships safely in a Wabi Crate S.',
    image: '/images/nursery-hinoki.jpg',
    photos: [
      { label: 'Photo 1 · Starter Stock Front', image: '/images/nursery-hinoki.jpg' },
      { label: 'Photo 2 · Basal Flare', image: '/images/nursery-hinoki.jpg' },
      { label: 'Photo 3 · Foliage Density', image: '/images/nursery-hinoki.jpg' },
      { label: 'Photo 4 · Wabi Crate S', image: '/images/wabi-crate.jpg' },
    ],
  },
  {
    id: 'lst-12',
    number: 12,
    region: 'EU',
    phytoExempt: true,
    title: 'Ligurian Palombino Alpine Ridge Suiseki in Custom Walnut Daiza',
    category: 'Suiseki',
    subcategory: 'Kuzuya & Figurative Stones',
    brand: 'Kamogawa / Palombino Suiseki',
    condition: 'Refined / Established',
    size: 'Chuhin (26–50cm)',
    year: 2021,
    specA: 'Width: 26 cm · Weight: 5.8 kg · Italian Apennines',
    specB: 'Hand-Chiseled Walnut Daiza · Wabi Stone Vault™',
    crateName: 'Wabi Stone Vault™ (Dual-Chamber Daiza Case)',
    priceEur: 685,
    msrpEur: 980,
    marketAvgEur: 760,
    location: 'Milan, Italy (EU)',
    shippingEur: 36,
    localPickup: true,
    favorites: 34,
    highDemand: false,
    verified: true,
    updatedAt: '1 day ago',
    seller: {
      name: 'Matteo R. (Private Collector)',
      rating: 4.96,
      reviews: 22,
      responseTime: '< 2 hours',
      verified: true,
      type: 'private',
    },
    originalLang: 'Italian Collector Note',
    originalDescription:
      'Palombino ligure naturale con venature di calcite e daiza in noce italiano scolpito a mano. Esposto al congresso AIAS.',
    description:
      'Collected in the Ligurian Apennines and fitted into a bespoke hand-carved Italian walnut daiza with cloud-footed apron. Mineral customs-exempt globally.',
    image: '/images/suiseki-mountain.jpg',
    photos: [
      { label: 'Photo 1 · Mountain Ridge View', image: '/images/suiseki-mountain.jpg' },
      { label: 'Photo 2 · Walnut Daiza Carving', image: '/images/suiseki-mountain.jpg' },
      { label: 'Photo 3 · Stone Vault™ Case', image: '/images/wabi-crate.jpg' },
      { label: 'Photo 4 · AIAS Exhibition Card', image: '/images/suiseki-mountain.jpg' },
    ],
  },
  {
    id: 'lst-13',
    number: 13,
    region: 'JP',
    phytoExempt: false,
    title: 'Exhibition Kinsai Satsuki Azalea in Hattori Cobalt Tokoname Oval',
    category: 'Bonsai',
    subcategory: 'Show-Ready',
    brand: 'Pinus thunbergii (Black Pine)',
    condition: 'Show-Ready',
    size: 'Chuhin (26–50cm)',
    year: 1981,
    specA: 'Height: 43 cm · 45 Yrs · Split Coral-Pink Star Blossoms',
    specB: 'Glazed Cobalt Hattori Oval · Wabi Crate M',
    crateName: 'Wabi Crate M (Pot-Lock™ + Hydro-Moss™)',
    priceEur: 2960,
    msrpEur: 3800,
    marketAvgEur: 3250,
    location: 'Kanuma, Tochigi (JP)',
    shippingEur: 49,
    localPickup: true,
    favorites: 61,
    highDemand: true,
    verified: true,
    updatedAt: '1 day ago',
    seller: {
      name: 'Tochigi Satsuki En (Verified Nursery)',
      rating: 5.0,
      reviews: 215,
      responseTime: '< 1 hour',
      verified: true,
      type: 'nursery',
    },
    originalLang: 'Japanese Nursery Record',
    originalDescription:
      '鹿沼産さつき「金采（きんさい）」樹齢45年。服部窯瑠璃釉楕円鉢入り。硬質鹿沼土100%植替え済み。',
    description:
      'Classic Kinsai cultivar featuring coral-vermilion star blossoms and a fluted basal trunk potted in 100% sifted hard Kanuma soil inside a cobalt Tokoname oval.',
    image: '/images/show-azalea.jpg',
    photos: [
      { label: 'Photo 1 · Full Bloom Display', image: '/images/show-azalea.jpg' },
      { label: 'Photo 2 · Cobalt Tokoname Pot', image: '/images/show-azalea.jpg' },
      { label: 'Photo 3 · Wabi Crate M', image: '/images/wabi-crate.jpg' },
      { label: 'Photo 4 · Root Nebari', image: '/images/show-azalea.jpg' },
    ],
  },
  {
    id: 'lst-14',
    number: 14,
    region: 'EU',
    phytoExempt: false,
    title: 'Shohin Itoigawa Shimpaku with Natural Live-Vein Twist',
    category: 'Bonsai',
    subcategory: 'Refined Bonsai',
    brand: 'Juniperus chinensis (Shimpaku)',
    condition: 'Refined / Established',
    size: 'Shohin (≤25cm)',
    year: 2004,
    specA: 'Height: 19 cm · Dense Itoigawa Scale Foliage',
    specB: 'Handbuilt Red-Clay Drum Pot · Wabi Crate S',
    crateName: 'Wabi Crate S (Shohin Suspension Box)',
    priceEur: 905,
    msrpEur: 1250,
    marketAvgEur: 1020,
    location: 'Brescia, Italy (EU)',
    shippingEur: 26,
    localPickup: true,
    favorites: 42,
    highDemand: true,
    verified: true,
    updatedAt: '2 days ago',
    seller: {
      name: 'Lorenzo B. (Private Collector)',
      rating: 4.92,
      reviews: 27,
      responseTime: '< 2 hours',
      verified: true,
      type: 'private',
    },
    originalLang: 'Italian Collector Note',
    originalDescription:
      'Ginepro Itoigawa shohin da 19 cm con shari naturale trattato con liquido jin. Vaso a tamburo artigianale.',
    description:
      'Compact 19 cm Shohin Itoigawa Shimpaku featuring emerald foliage pads and lime-sulfur preserved shari deadwood. Ready for a 5-tree Shohin box display.',
    image: '/images/refined-itoigawa.jpg',
    photos: [
      { label: 'Photo 1 · Shohin Front', image: '/images/refined-itoigawa.jpg' },
      { label: 'Photo 2 · Deadwood Shari', image: '/images/refined-itoigawa.jpg' },
      { label: 'Photo 3 · Wabi Crate S', image: '/images/wabi-crate.jpg' },
      { label: 'Photo 4 · Drum Pot Detail', image: '/images/refined-itoigawa.jpg' },
    ],
  },
  {
    id: 'lst-15',
    number: 15,
    region: 'JP',
    phytoExempt: false,
    title: 'Japanese Shunran ‘Nihon-haru’ (日本春蘭) White-Margined Orchid',
    category: 'Orchids',
    subcategory: 'Shunran & Kanran',
    brand: 'Neofinetia falcata (Fūkiran)',
    condition: 'Refined / Established',
    size: 'Shohin (≤25cm)',
    year: 2023,
    specA: '5 Pseudobulbs + 2 Leads · Crisp Fukurin White Margin',
    specB: 'Traditional Footed Ranhachi Trumpet Pot · Wabi Ran-Pod™',
    crateName: 'Wabi Ran-Pod™ (Waist-Lock Orchid Cloche)',
    priceEur: 445,
    msrpEur: 590,
    marketAvgEur: 495,
    location: 'Hamamatsu, Shizuoka (JP)',
    shippingEur: 22,
    localPickup: true,
    favorites: 27,
    highDemand: false,
    verified: true,
    updatedAt: '2 days ago',
    seller: {
      name: 'Shizuoka Toyoran En (Verified Nursery)',
      rating: 4.99,
      reviews: 134,
      responseTime: '< 1 hour',
      verified: true,
      type: 'nursery',
    },
    originalLang: 'Japanese Toyoran Registry',
    originalDescription:
      '日本春蘭覆輪芸品種。5本立ち・花芽2付き。伝統的な蘭鉢にて湿度管理ポッドで発送。',
    description:
      'Classical Japanese Spring Orchid displaying crisp cream-white marginal leaf striping (Fukurin) year-round and thick apple-green lotus-form petals in early spring.',
    image: '/images/orchid-fukiran.jpg',
    photos: [
      { label: 'Photo 1 · Orchid & Trumpet Pot', image: '/images/orchid-fukiran.jpg' },
      { label: 'Photo 2 · Leaf Margin Art', image: '/images/orchid-fukiran.jpg' },
      { label: 'Photo 3 · Wabi Ran-Pod™', image: '/images/wabi-crate.jpg' },
      { label: 'Photo 4 · Root System', image: '/images/orchid-fukiran.jpg' },
    ],
  },
  {
    id: 'lst-16',
    number: 16,
    region: 'UK',
    phytoExempt: false,
    title: 'Cotswold-Grown Pre-Bonsai Trident Maple Over Limestone',
    category: 'Bonsai',
    subcategory: 'Pre-Bonsai',
    brand: 'Acer palmatum (Japanese Maple)',
    condition: 'In-Training / Wired',
    size: 'Chuhin (26–50cm)',
    year: 2010,
    specA: 'Height: 34 cm · UK H6 Outdoor Acclimated',
    specB: 'Frost-Proof Stoneware Training Oval · Wabi Crate M',
    crateName: 'Wabi Crate M (Pot-Lock™ + Hydro-Moss™)',
    priceEur: 455,
    msrpEur: 620,
    marketAvgEur: 510,
    location: 'Cirencester, UK',
    shippingEur: 40,
    localPickup: true,
    favorites: 24,
    highDemand: false,
    verified: true,
    updatedAt: '2 days ago',
    seller: {
      name: 'Alistair H. (Private Collector)',
      rating: 4.95,
      reviews: 15,
      responseTime: '< 2 hours',
      verified: true,
      type: 'private',
    },
    originalLang: 'UK Collector Notes',
    originalDescription:
      'Grown outdoors in Gloucestershire. Freshly wired in copper with balanced directional taper. DEFRA UK mainland.',
    description:
      'Acclimated outdoors year-round in the Cotswolds. Freshly wired in annealed copper this season with balanced directional movement and exfoliating bark.',
    image: '/images/prebonsai-trident.jpg',
    photos: [
      { label: 'Photo 1 · Front Elevation', image: '/images/prebonsai-trident.jpg' },
      { label: 'Photo 2 · Copper Wiring', image: '/images/prebonsai-trident.jpg' },
      { label: 'Photo 3 · Wabi Crate M', image: '/images/wabi-crate.jpg' },
      { label: 'Photo 4 · Training Pot', image: '/images/prebonsai-trident.jpg' },
    ],
  },
];

// ============================================================================
// 3. UNIVERSAL HELPERS (Regional Currency & Fee Calculations)
// ============================================================================
function formatPrice(eurAmount, currency) {
  if (currency === 'USD') {
    return `$${Math.round(eurAmount * REGIONS.US.rateFromEur).toLocaleString('en-US')}`;
  }
  if (currency === 'JPY') {
    return `¥${Math.round(eurAmount * REGIONS.JP.rateFromEur).toLocaleString('en-US')}`;
  }
  if (currency === 'GBP') {
    return `£${Math.round(eurAmount * REGIONS.UK.rateFromEur).toLocaleString('en-US')}`;
  }
  return `€ ${Math.round(eurAmount).toLocaleString('en-US')}`;
}

function calcBuyerProtectionEur(priceEur, pickup = false) {
  if (pickup) return 0;
  return Math.round(
    priceEur * MARKETPLACE_CONFIG.feeRules.buyerProtectionRate +
      MARKETPLACE_CONFIG.feeRules.buyerProtectionFlatEur
  );
}

function calcSellerCommissionEur(priceEur) {
  return Math.round(priceEur * MARKETPLACE_CONFIG.feeRules.sellerCommissionRate);
}

function getDiscountPct(price, msrp) {
  if (!msrp || msrp <= price) return 0;
  return Math.round(((msrp - price) / msrp) * 100);
}

// ============================================================================
// 4. SHARED UI PRIMITIVES (Real Photography + Fallback Studio Placeholders)
// ============================================================================
function TrustStars({ size = 18 }) {
  return (
    <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <span
          key={i}
          style={{ width: size, height: size }}
          className="inline-flex items-center justify-center bg-[#00B67A] text-white rounded-[2px]"
        >
          <Star className="w-3 h-3 fill-white text-white" />
        </span>
      ))}
    </div>
  );
}

function PlaceholderPhoto({
  number,
  category,
  image = null,
  angleLabel = 'Photo 1 · Front',
  tone = 'from-[#F4F4F5] to-[#E4E4E7]',
  compact = false,
  className = '',
}) {
  if (image) {
    return (
      <div className={`relative w-full h-full bg-[#F4F4F5] select-none overflow-hidden ${className}`}>
        <img
          src={image}
          alt={`${category} #${number} — ${angleLabel}`}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        {!compact && angleLabel && (
          <span className="absolute bottom-2.5 left-2.5 z-10 px-2 py-0.5 rounded-md bg-white/90 backdrop-blur-xs border border-[#E5E7EB] text-[10px] font-semibold text-[#111111]">
            {angleLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full bg-gradient-to-br ${tone} flex flex-col items-center justify-center select-none overflow-hidden ${className}`}
    >
      <div
        className="absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #A1A1AA 1px, transparent 1px), linear-gradient(to bottom, #A1A1AA 1px, transparent 1px)',
          backgroundSize: compact ? '16px 16px' : '28px 28px',
        }}
      />
      <div className="relative z-10 flex flex-col items-center text-center px-3">
        <div
          className={`${
            compact ? 'w-7 h-7 rounded-lg' : 'w-12 h-12 rounded-2xl'
          } bg-white/90 border border-[#E5E7EB] shadow-xs flex items-center justify-center text-[#111111]`}
        >
          <Box className={compact ? 'w-3.5 h-3.5' : 'w-5 h-5'} strokeWidth={1.75} />
        </div>
        {!compact && (
          <>
            <span className="mt-2.5 text-xs font-bold tracking-tight text-[#111111]">
              Listing #{number}
            </span>
            <span className="mt-0.5 text-[11px] font-medium text-[#6B7280]">
              {category}
            </span>
          </>
        )}
      </div>
      {!compact && (
        <span className="absolute bottom-2.5 left-2.5 z-10 px-2 py-0.5 rounded-md bg-white/90 border border-[#E5E7EB] text-[10px] font-semibold text-[#4B5563]">
          {angleLabel}
        </span>
      )}
    </div>
  );
}

function ProductCard({ item, currency, isSaved, onToggleSave, onSelect }) {
  const [showInclTip, setShowInclTip] = useState(false);
  const favCount = item.favorites + (isSaved ? 1 : 0);
  const bpFee = calcBuyerProtectionEur(item.priceEur);

  return (
    <article
      onClick={() => onSelect(item)}
      className="group cursor-pointer flex flex-col bg-white relative"
    >
      {/* Aspect-Square Photo */}
      <div className="relative aspect-square w-full rounded-xl bg-[#F6F6F7] overflow-hidden border border-[#E5E7EB]">
        <div className="w-full h-full transition-transform duration-500 group-hover:scale-[1.03]">
          <PlaceholderPhoto
            number={item.number}
            category={item.category}
            image={item.photos?.[0]?.image || item.image}
            angleLabel={item.crateName ? `📦 ${item.crateName.split('(')[0].trim()}` : item.photos?.[0]?.label}
            tone={item.photos?.[0]?.tone}
          />
        </div>

        {/* Top-left: Condition / Verified or High Demand badge */}
        <div className="absolute top-2.5 left-2.5 z-10 flex flex-col gap-1">
          {item.highDemand ? (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FFF3EB] text-[#C2410C] text-[11px] font-semibold shadow-xs">
              <Flame className="w-3 h-3 fill-[#C2410C]" />
              High demand
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/95 border border-[#E5E7EB] text-[#111111] text-[11px] font-semibold shadow-xs">
              {item.verified && <CheckCircle2 className="w-3 h-3 text-[#00B67A]" />}
              {item.condition}
            </span>
          )}
        </div>

        {/* Top-right: Heart wishlist button */}
        <button
          type="button"
          aria-label={isSaved ? 'Remove from wishlist' : 'Save item'}
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(item.id);
          }}
          className="absolute top-2.5 right-2.5 z-10 inline-flex items-center gap-1 px-2 py-1 rounded-full bg-white/95 hover:bg-white border border-[#E5E7EB] text-[11px] font-semibold text-[#111111] shadow-xs transition-transform hover:scale-105"
        >
          <Heart
            className={`w-3.5 h-3.5 ${
              isSaved ? 'fill-[#EF4444] text-[#EF4444]' : 'text-[#111111]'
            }`}
          />
          <span className="tabular-nums">{favCount}</span>
        </button>
      </div>

      {/* Card Metadata */}
      <div className="pt-2.5 space-y-1">
        <div className="text-xs font-medium text-[#6B7280] truncate">{item.brand}</div>
        <h3 className="text-[14px] font-semibold text-[#111111] truncate leading-snug group-hover:underline">
          {item.title}
        </h3>
        <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
          <span className="px-1.5 py-0.5 rounded bg-[#F6F6F7] text-[11px] text-[#4B5563] font-medium">
            {item.size}
          </span>
          <span className="px-1.5 py-0.5 rounded bg-[#F6F6F7] text-[11px] text-[#4B5563] font-medium">
            {item.year}
          </span>
          <span className="px-1.5 py-0.5 rounded bg-[#F6F6F7] text-[11px] text-[#4B5563] font-medium truncate max-w-[110px]">
            {item.subcategory}
          </span>
        </div>

        {/* Price + incl. popover + MSRP */}
        <div className="pt-1 flex items-baseline flex-wrap gap-x-1.5 gap-y-0.5 relative">
          <span className="text-[15px] font-bold text-[#111111] tabular-nums">
            {formatPrice(item.priceEur, currency)}
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setShowInclTip((s) => !s);
            }}
            onMouseEnter={() => setShowInclTip(true)}
            onMouseLeave={() => setShowInclTip(false)}
            className="text-[11px] text-[#6B7280] underline decoration-dotted hover:text-[#111111]"
          >
            incl.
          </button>
          {item.msrpEur && item.msrpEur > item.priceEur && (
            <span className="text-[11px] text-[#9CA3AF] line-through tabular-nums ml-0.5">
              {formatPrice(item.msrpEur, currency)}
            </span>
          )}

          {showInclTip && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute left-0 bottom-7 z-20 w-56 p-3 rounded-xl bg-[#111111] text-white text-[11px] leading-relaxed shadow-xl"
            >
              <div className="font-semibold text-[#00B67A] mb-0.5">
                Buyer Protection included
              </div>
              Escrow protection ({formatPrice(bpFee, currency)}) + 48h inspection window.
              Free with local pickup.
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

// ============================================================================
// 5. MAIN APPLICATION
// ============================================================================
export default function App() {
  const [listings, setListings] = useState(INITIAL_LISTINGS);
  // Views: 'home' | 'hub' | 'shop' | 'pdp' | 'buyer-protection' | 'fees' | 'how-it-works'
  const [view, setView] = useState('home');
  const [activeHub, setActiveHub] = useState('bonsai');
  const [selectedId, setSelectedId] = useState(INITIAL_LISTINGS[0].id);
  const [regionCode, setRegionCode] = useState('US');
  const regionConfig = REGIONS[regionCode] || REGIONS.US;
  const currency = regionConfig.currency;

  // Header & User State
  const [searchScope, setSearchScope] = useState('All categories');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState(null);
  const [headerDropdown, setHeaderDropdown] = useState(null);
  const [demoUser, setDemoUser] = useState(null);

  // Saved / Wishlist & Toast
  const [savedIds, setSavedIds] = useState(['lst-1', 'lst-4']);
  const [toast, setToast] = useState('');

  // Shop Filters
  const [filters, setFilters] = useState({
    categories: [],
    subcategories: [],
    brands: [],
    sizes: [],
    conditions: [],
    delivery: [], // 'shipping' | 'pickup'
    maxPrice: 6000,
    highDemandOnly: false,
  });
  const [brandSearch, setBrandSearch] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Modals & Drawers
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [sellWizardOpen, setSellWizardOpen] = useState(false);
  const [offerItem, setOfferItem] = useState(null);
  const [checkoutState, setCheckoutState] = useState(null);
  const [chatItem, setChatItem] = useState(null);
  const [chatHistory, setChatHistory] = useState({});

  // Regional listings: show user's country first + globally customs-exempt Suiseki/Tools
  const regionalListings = useMemo(() => {
    const domesticAndExempt = listings.filter(
      (i) => i.region === regionCode || i.phytoExempt
    );
    const pool = domesticAndExempt.length >= 6 ? domesticAndExempt : listings;
    return [...pool].sort((a, b) => {
      const aDom = a.region === regionCode ? 1 : 0;
      const bDom = b.region === regionCode ? 1 : 0;
      return bDom - aDom;
    });
  }, [listings, regionCode]);

  const selectedItem = useMemo(
    () => listings.find((i) => i.id === selectedId) || listings[0],
    [listings, selectedId]
  );

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  };

  const cycleRegion = () => {
    const order = ['US', 'EU', 'JP', 'UK'];
    const next = order[(order.indexOf(regionCode) + 1) % order.length];
    setRegionCode(next);
    showToast(`Switched regional feed to ${REGIONS[next].flag} ${REGIONS[next].label} (${REGIONS[next].currency})`);
  };

  const toggleSave = (id) => {
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      showToast(exists ? 'Removed from wishlist' : 'Saved to wishlist');
      return exists ? prev.filter((x) => x !== id) : [...prev, id];
    });
  };

  const navigateTo = (nextView) => {
    setView(nextView);
    setActiveMegaMenu(null);
    setHeaderDropdown(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openHub = (hubId) => {
    setActiveHub(hubId);
    navigateTo('hub');
  };

  const openShop = (patch = {}, queryOverride = null) => {
    setFilters({
      categories: [],
      subcategories: [],
      brands: [],
      sizes: [],
      conditions: [],
      delivery: [],
      maxPrice: 6000,
      highDemandOnly: false,
      ...patch,
    });
    if (queryOverride !== null) setSearchQuery(queryOverride);
    navigateTo('shop');
  };

  const openPdp = (item) => {
    setSelectedId(item.id);
    setSearchFocused(false);
    setWishlistOpen(false);
    navigateTo('pdp');
  };

  const openChatWithOffer = (item, offerEur) => {
    const msg = `Hi ${item.seller.name}, I submitted an offer of ${formatPrice(
      offerEur,
      currency
    )} for ${item.title}.`;
    setChatHistory((prev) => ({
      ...prev,
      [item.id]: [
        ...(prev[item.id] || [
          {
            from: 'seller',
            text: `Hi! Happy to answer any questions about ${item.title}.`,
          },
        ]),
        { from: 'buyer', text: msg },
        {
          from: 'seller',
          text: 'Thanks for your offer! I will review it and reply shortly.',
        },
      ],
    }));
    setOfferItem(null);
    setChatItem(item);
    showToast(`Offer of ${formatPrice(offerEur, currency)} submitted!`);
  };

  // Instant Search Results
  const instantMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return regionalListings
      .filter((item) => {
        if (searchScope !== 'All categories' && item.category !== searchScope) return false;
        if (!q) return true;
        return `${item.title} ${item.brand} ${item.category} ${item.subcategory} ${item.location}`
          .toLowerCase()
          .includes(q);
      })
      .slice(0, 5);
  }, [regionalListings, searchQuery, searchScope]);

  // Filtered & Sorted Catalog
  const filteredListings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let result = regionalListings.filter((item) => {
      if (q) {
        const hay = `${item.title} ${item.brand} ${item.category} ${item.subcategory} ${item.location}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (filters.categories.length && !filters.categories.includes(item.category)) return false;
      if (filters.subcategories.length && !filters.subcategories.includes(item.subcategory)) {
        return false;
      }
      if (filters.brands.length && !filters.brands.includes(item.brand)) return false;
      if (filters.sizes.length && !filters.sizes.includes(item.size)) return false;
      if (filters.conditions.length && !filters.conditions.includes(item.condition)) return false;
      if (filters.delivery.includes('pickup') && !item.localPickup) return false;
      if (filters.maxPrice && item.priceEur > Number(filters.maxPrice)) return false;
      if (filters.highDemandOnly && !item.highDemand) return false;
      return true;
    });

    if (sortBy === 'newest') {
      result = [...result].sort((a, b) => b.year - a.year || b.number - a.number);
    } else if (sortBy === 'price_asc') {
      result = [...result].sort((a, b) => a.priceEur - b.priceEur);
    } else if (sortBy === 'price_desc') {
      result = [...result].sort((a, b) => b.priceEur - a.priceEur);
    } else if (sortBy === 'popular') {
      result = [...result].sort((a, b) => b.favorites - a.favorites);
    }
    return result;
  }, [regionalListings, searchQuery, filters, sortBy]);

  const savedItems = useMemo(
    () => listings.filter((i) => savedIds.includes(i.id)),
    [listings, savedIds]
  );

  const handlePublishItem = (newItem) => {
    setListings((prev) => [newItem, ...prev]);
    setSellWizardOpen(false);
    showToast(`${newItem.title} is now live!`);
    openPdp(newItem);
  };

  return (
    <div className="min-h-screen bg-white text-[#09090B] font-sans antialiased flex flex-col">
      {/* ====================================================================
          1. STICKY TWO-ROW HEADER
         ==================================================================== */}
      <header
        className="sticky top-0 z-40 bg-white border-b border-[#E5E7EB]"
        onMouseLeave={() => {
          setActiveMegaMenu(null);
          setHeaderDropdown(null);
        }}
      >
        {/* Row 1 */}
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3 sm:gap-5">
          {/* Lowercase Bold Wordmark */}
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="text-[23px] font-black tracking-[-0.04em] text-[#09090B] leading-none shrink-0 hover:opacity-80"
          >
            {MARKETPLACE_CONFIG.brandName}
          </button>

          {/* Scoped Live Search Bar */}
          <div className="relative flex-1 max-w-2xl">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSearchFocused(false);
                openShop(
                  searchScope !== 'All categories' ? { categories: [searchScope] } : {},
                  searchQuery
                );
              }}
              className="flex items-center bg-[#F6F6F7] border border-transparent focus-within:border-[#111111] focus-within:bg-white rounded-full transition-all"
            >
              <div className="hidden sm:flex items-center border-r border-[#E5E7EB] pl-3.5 pr-2 py-2">
                <select
                  aria-label="Category scope"
                  value={searchScope}
                  onChange={(e) => setSearchScope(e.target.value)}
                  className="bg-transparent text-xs font-semibold text-[#111111] outline-none cursor-pointer pr-1"
                >
                  <option value="All categories">All categories</option>
                  {MARKETPLACE_CONFIG.categories
                    .filter((c) => c.id !== 'More')
                    .map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                </select>
              </div>
              <div className="relative flex-1 flex items-center">
                <Search className="w-4 h-4 text-[#6B7280] ml-3.5 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={MARKETPLACE_CONFIG.searchPlaceholder}
                  className="w-full bg-transparent px-2.5 py-2.5 text-sm text-[#111111] placeholder:text-[#6B7280] outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="mr-3 text-[#6B7280] hover:text-[#111111]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </form>

            {/* Instant Search Dropdown */}
            {searchFocused && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setSearchFocused(false)}
                />
                <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-20 bg-white border border-[#E5E7EB] rounded-2xl shadow-xl overflow-hidden">
                  <div className="px-4 py-2.5 bg-[#F6F6F7] border-b border-[#E5E7EB] flex items-center justify-between text-[11px] font-semibold text-[#6B7280]">
                    <span>
                      {searchQuery
                        ? `Results in ${searchScope}`
                        : `Featured in ${searchScope}`}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchFocused(false);
                        openShop(
                          searchScope !== 'All categories'
                            ? { categories: [searchScope] }
                            : {}
                        );
                      }}
                      className="text-[#111111] hover:underline"
                    >
                      View all
                    </button>
                  </div>
                  <div className="p-2">
                    {instantMatches.length === 0 ? (
                      <div className="p-4 text-sm text-[#6B7280]">
                        No listings matching &quot;{searchQuery}&quot;.
                      </div>
                    ) : (
                      instantMatches.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => openPdp(item)}
                          className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-[#F6F6F7] text-left transition-colors"
                        >
                          <div className="w-12 h-12 rounded-lg overflow-hidden border border-[#E5E7EB] shrink-0">
                            <PlaceholderPhoto
                              number={item.number}
                              category={item.category}
                              image={item.photos?.[0]?.image || item.image}
                              compact
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-xs font-semibold text-[#111111] truncate">
                              {item.title} · {item.brand}
                            </div>
                            <div className="text-[11px] text-[#6B7280] truncate">
                              {item.category} · {item.condition} · {item.size}
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            <div className="text-sm font-bold text-[#111111] tabular-nums">
                              {formatPrice(item.priceEur, currency)}
                            </div>
                            <div className="text-[10px] text-[#6B7280]">incl.</div>
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Right Header Controls */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            {/* Selling Dropdown */}
            <div
              className="relative hidden xl:block"
              onMouseEnter={() => setHeaderDropdown('selling')}
            >
              <button
                type="button"
                onClick={() =>
                  setHeaderDropdown((d) => (d === 'selling' ? null : 'selling'))
                }
                className="px-2.5 py-2 text-sm font-medium text-[#111111] hover:bg-[#F6F6F7] rounded-lg inline-flex items-center gap-1"
              >
                Selling <ChevronDown className="w-3.5 h-3.5 text-[#6B7280]" />
              </button>
              {headerDropdown === 'selling' && (
                <div className="absolute right-0 top-full mt-1 w-52 bg-white border border-[#E5E7EB] rounded-xl shadow-lg py-1.5 z-30">
                  <button
                    type="button"
                    onClick={() => {
                      setHeaderDropdown(null);
                      setSellWizardOpen(true);
                    }}
                    className="w-full text-left px-4 py-2 text-sm hover:bg-[#F6F6F7]"
                  >
                    Start Selling
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo('how-it-works')}
                    className="w-full text-left px-4 py-2 text-sm hover:bg-[#F6F6F7]"
                  >
                    How Selling Works
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo('fees')}
                    className="w-full text-left px-4 py-2 text-sm hover:bg-[#F6F6F7]"
                  >
                    Seller Fees
                  </button>
                </div>
              )}
            </div>

            {/* Help Dropdown */}
            <div
              className="relative hidden xl:block"
              onMouseEnter={() => setHeaderDropdown('help')}
            >
              <button
                type="button"
                onClick={() => setHeaderDropdown((d) => (d === 'help' ? null : 'help'))}
                className="px-2.5 py-2 text-sm font-medium text-[#111111] hover:bg-[#F6F6F7] rounded-lg inline-flex items-center gap-1"
              >
                Help <ChevronDown className="w-3.5 h-3.5 text-[#6B7280]" />
              </button>
              {headerDropdown === 'help' && (
                <div className="absolute right-0 top-full mt-1 w-52 bg-white border border-[#E5E7EB] rounded-xl shadow-lg py-1.5 z-30">
                  <button
                    type="button"
                    onClick={() => navigateTo('buyer-protection')}
                    className="w-full text-left px-4 py-2 text-sm hover:bg-[#F6F6F7]"
                  >
                    Buyer Protection &amp; Wabi Crates
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo('how-it-works')}
                    className="w-full text-left px-4 py-2 text-sm hover:bg-[#F6F6F7]"
                  >
                    How It Works
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo('fees')}
                    className="w-full text-left px-4 py-2 text-sm hover:bg-[#F6F6F7]"
                  >
                    Fees Explained
                  </button>
                </div>
              )}
            </div>

            {/* Live Regional Country & Currency Switcher */}
            <div className="relative hidden lg:block" onMouseEnter={() => setHeaderDropdown('region')}>
              <button
                type="button"
                onClick={cycleRegion}
                className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg hover:bg-[#F6F6F7] text-xs font-semibold text-[#111111]"
                title="Switch Regional Country Bio-Zone & Currency"
              >
                <span>{regionConfig.flag}</span>
                <span>
                  {regionConfig.code} · {regionConfig.symbol} {regionConfig.currency}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-[#6B7280]" />
              </button>
              {headerDropdown === 'region' && (
                <div className="absolute right-0 top-full mt-1 w-56 bg-white border border-[#E5E7EB] rounded-xl shadow-lg py-1.5 z-30">
                  <div className="px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
                    Regional Phytosanitary Feed
                  </div>
                  {Object.values(REGIONS).map((r) => (
                    <button
                      key={r.code}
                      type="button"
                      onClick={() => {
                        setRegionCode(r.code);
                        setHeaderDropdown(null);
                        showToast(`Regional feed set to ${r.flag} ${r.label} (${r.phytoZone})`);
                      }}
                      className={`w-full text-left px-3.5 py-2 text-xs flex items-center justify-between hover:bg-[#F6F6F7] ${
                        regionCode === r.code ? 'font-bold text-[#09090B] bg-[#F6F6F7]' : 'text-[#4B5563]'
                      }`}
                    >
                      <span>
                        {r.flag} {r.label}
                      </span>
                      <span className="text-[11px] text-[#6B7280]">{r.currency}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Wishlist */}
            <button
              type="button"
              onClick={() => setWishlistOpen(true)}
              aria-label="Open wishlist"
              className="relative w-9 h-9 rounded-lg hover:bg-[#F6F6F7] flex items-center justify-center"
            >
              <Heart className="w-5 h-5 text-[#111111]" />
              {savedIds.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#111111] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {savedIds.length}
                </span>
              )}
            </button>

            {/* Demo Login Toggle */}
            <button
              type="button"
              onClick={() => setLoginOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg hover:bg-[#F6F6F7] text-sm font-semibold text-[#111111]"
            >
              {demoUser ? (
                <>
                  <span className="w-6 h-6 rounded-full bg-[#111111] text-white text-[11px] flex items-center justify-center">
                    D
                  </span>
                  <span>Demo User</span>
                </>
              ) : (
                'Login'
              )}
            </button>

            {/* Solid Black Sell CTA */}
            <button
              type="button"
              onClick={() => setSellWizardOpen(true)}
              className="px-4 py-2 rounded-lg bg-[#09090B] hover:bg-[#27272A] text-white text-sm font-semibold transition-colors"
            >
              Sell
            </button>
          </div>
        </div>

        {/* Row 2: Category Navigation + Full-Width Hover Mega-Menus */}
        <nav className="border-t border-[#F1F1F3] bg-white">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 flex items-center gap-5 sm:gap-7 overflow-x-auto h-11">
            <button
              type="button"
              onClick={() => openShop({}, '')}
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#111111] whitespace-nowrap shrink-0"
            >
              <Menu className="w-4 h-4" />
              All listings
            </button>
            <span className="h-4 w-px bg-[#E5E7EB] shrink-0" />
            {MARKETPLACE_CONFIG.categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onMouseEnter={() => setActiveMegaMenu(cat)}
                onClick={() =>
                  cat.hubId ? openHub(cat.hubId) : openShop({ categories: [cat.id] }, '')
                }
                className={`inline-flex items-center gap-1.5 text-[13px] font-medium whitespace-nowrap py-2.5 border-b-2 transition-colors ${
                  activeMegaMenu?.id === cat.id
                    ? 'border-[#111111] text-[#111111]'
                    : 'border-transparent text-[#4B5563] hover:text-[#111111]'
                }`}
              >
                <span>{cat.label}</span>
                {cat.badge && (
                  <span className="px-1.5 py-0.5 rounded bg-[#E0F2FE] text-[#0369A1] text-[10px] font-bold leading-none">
                    {cat.badge}
                  </span>
                )}
              </button>
            ))}
          </div>
        </nav>

        {/* Full-Width Hover Mega-Menu */}
        {activeMegaMenu && (
          <div className="hidden md:block absolute left-0 right-0 top-full bg-white border-b border-[#E5E7EB] shadow-[0_18px_36px_rgba(0,0,0,0.08)] z-30">
            <div className="max-w-[1360px] mx-auto px-6 py-7 grid grid-cols-4 gap-8">
              {/* Subcategories */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#6B7280] mb-3">
                  Subcategories
                </h4>
                <ul className="space-y-2">
                  {activeMegaMenu.subcategories.map((sub) => (
                    <li key={sub}>
                      <button
                        type="button"
                        onClick={() =>
                          openShop(
                            {
                              categories:
                                activeMegaMenu.id === 'More' ? [] : [activeMegaMenu.id],
                              subcategories: [sub],
                            },
                            ''
                          )
                        }
                        className="text-sm text-[#4B5563] hover:text-[#111111] hover:underline"
                      >
                        {sub}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Popular Species / Makers */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#6B7280] mb-3">
                  Popular Species &amp; Makers
                </h4>
                <ul className="space-y-2">
                  {MARKETPLACE_CONFIG.brands.map((b) => (
                    <li key={b}>
                      <button
                        type="button"
                        onClick={() => openShop({ brands: [b] }, '')}
                        className="text-sm text-[#4B5563] hover:text-[#111111] hover:underline"
                      >
                        {b}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Shop by Budget */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#6B7280] mb-3">
                  Shop by Budget
                </h4>
                <ul className="space-y-2">
                  {MARKETPLACE_CONFIG.budgets.map((b) => (
                    <li key={b.label}>
                      <button
                        type="button"
                        onClick={() => openShop({ maxPrice: Number(b.maxPrice) }, '')}
                        className="text-sm text-[#4B5563] hover:text-[#111111] hover:underline"
                      >
                        {b.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Featured Hub Card */}
              <div className="p-5 rounded-xl bg-[#F6F6F7] border border-[#E5E7EB] flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#00B67A]">
                    Featured Hub · {regionConfig.flag} {regionConfig.code}
                  </span>
                  <div className="text-base font-bold mt-1">{activeMegaMenu.label}</div>
                  <p className="text-xs text-[#6B7280] mt-1 leading-relaxed">
                    Browse regional listings from private collectors &amp; nurseries with Wabi Crate™ protection.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    activeMegaMenu.hubId
                      ? openHub(activeMegaMenu.hubId)
                      : openShop({ categories: [activeMegaMenu.id] }, '')
                  }
                  className="mt-4 w-fit inline-flex items-center gap-1 text-xs font-semibold text-[#111111] hover:underline"
                >
                  Explore {activeMegaMenu.label} <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* ====================================================================
          2. VIEW ROUTER
         ==================================================================== */}
      <main className="flex-1">
        {view === 'home' && (
          <HomeView
            listings={regionalListings}
            regionConfig={regionConfig}
            currency={currency}
            savedIds={savedIds}
            onToggleSave={toggleSave}
            onSelect={openPdp}
            onOpenHub={openHub}
            onOpenShop={openShop}
            onOpenSell={() => setSellWizardOpen(true)}
            onNavigate={navigateTo}
            onShowToast={showToast}
          />
        )}

        {view === 'hub' && (
          <CategoryHubView
            hubId={activeHub}
            listings={regionalListings}
            currency={currency}
            savedIds={savedIds}
            onToggleSave={toggleSave}
            onSelect={openPdp}
            onOpenHub={openHub}
            onOpenShop={openShop}
            onOpenSell={() => setSellWizardOpen(true)}
          />
        )}

        {view === 'shop' && (
          <ShopView
            listings={filteredListings}
            allListings={regionalListings}
            currency={currency}
            filters={filters}
            setFilters={setFilters}
            brandSearch={brandSearch}
            setBrandSearch={setBrandSearch}
            sortBy={sortBy}
            setSortBy={setSortBy}
            savedIds={savedIds}
            onToggleSave={toggleSave}
            onSelect={openPdp}
            onGoHome={() => navigateTo('home')}
            mobileFiltersOpen={mobileFiltersOpen}
            setMobileFiltersOpen={setMobileFiltersOpen}
          />
        )}

        {view === 'pdp' && selectedItem && (
          <ProductDetailView
            item={selectedItem}
            allListings={regionalListings}
            currency={currency}
            isSaved={savedIds.includes(selectedItem.id)}
            onToggleSave={toggleSave}
            onGoHome={() => navigateTo('home')}
            onOpenShop={openShop}
            onSelect={openPdp}
            onBuyNow={(pickup) => setCheckoutState({ item: selectedItem, pickup })}
            onMakeOffer={() => setOfferItem(selectedItem)}
            onAskQuestion={() => setChatItem(selectedItem)}
            onOpenBuyerProtection={() => navigateTo('buyer-protection')}
            onShare={() => showToast('Listing link copied to clipboard')}
          />
        )}

        {view === 'buyer-protection' && (
          <BuyerProtectionView
            onGoHome={() => navigateTo('home')}
            onOpenShop={() => openShop({}, '')}
          />
        )}

        {view === 'fees' && (
          <FeesExplainedView
            currency={currency}
            onGoHome={() => navigateTo('home')}
            onOpenSell={() => setSellWizardOpen(true)}
          />
        )}

        {view === 'how-it-works' && (
          <HowItWorksView
            onGoHome={() => navigateTo('home')}
            onOpenShop={() => openShop({}, '')}
            onOpenSell={() => setSellWizardOpen(true)}
          />
        )}
      </main>

      {/* ====================================================================
          3. COMPREHENSIVE STRUCTURED FOOTER
         ==================================================================== */}
      <footer className="bg-[#09090B] text-white mt-20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-14 space-y-10">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-10 border-b border-white/10">
            <div className="col-span-2 md:col-span-1 space-y-3">
              <div className="text-2xl font-black tracking-[-0.04em]">
                {MARKETPLACE_CONFIG.brandName}
              </div>
              <p className="text-xs text-white/65 leading-relaxed">
                The regional marketplace for bonsai, forged tools &amp; wire, suiseki viewing
                stones and classical oriental orchids — shipped in custom Wabi Crates.
              </p>
              <button
                type="button"
                onClick={cycleRegion}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/20 text-xs font-medium hover:border-white/50"
              >
                <Globe className="w-3.5 h-3.5" />
                {regionConfig.flag} {regionConfig.label} · {regionConfig.currency}
              </button>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white/50 mb-3.5">
                Marketplace
              </h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li>
                  <button type="button" onClick={() => openHub('bonsai')} className="hover:text-white">
                    Bonsai Hub
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => openHub('tools')} className="hover:text-white">
                    Tools, Wire &amp; Jin Liquid
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => openHub('suiseki')} className="hover:text-white">
                    Suiseki Hub
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => openHub('orchids')} className="hover:text-white">
                    Oriental Orchids Hub
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white/50 mb-3.5">
                Selling
              </h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li>
                  <button
                    type="button"
                    onClick={() => setSellWizardOpen(true)}
                    className="hover:text-white"
                  >
                    Start Selling
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('fees')}
                    className="hover:text-white"
                  >
                    Fees Explained
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('how-it-works')}
                    className="hover:text-white"
                  >
                    How Wabi Crates Work
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white/50 mb-3.5">
                Trust &amp; Safety
              </h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('buyer-protection')}
                    className="hover:text-white"
                  >
                    Buyer Protection
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('how-it-works')}
                    className="hover:text-white"
                  >
                    How It Works
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('fees')}
                    className="hover:text-white"
                  >
                    Fee Calculator
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white/50 mb-3.5">
                Company &amp; Legal
              </h4>
              <ul className="space-y-2 text-sm text-white/80">
                {['About wabi', 'Phytosanitary Guide', 'Privacy Policy', 'Contact'].map((x) => (
                  <li key={x}>
                    <button
                      type="button"
                      onClick={() => showToast(x)}
                      className="hover:text-white"
                    >
                      {x}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
            <div>
              © {new Date().getFullYear()} {MARKETPLACE_CONFIG.brandName}. All rights reserved.
            </div>
            <div className="flex items-center gap-4">
              <span>Escrow Protected</span>
              <span>Wabi Crate™ Shipping</span>
              <span>48h Live Inspection</span>
            </div>
          </div>
        </div>
      </footer>

      {/* ====================================================================
          4. INTERACTIVE MODALS & DRAWERS
         ==================================================================== */}
      {wishlistOpen && (
        <WishlistDrawer
          items={savedItems}
          currency={currency}
          onClose={() => setWishlistOpen(false)}
          onRemove={toggleSave}
          onSelect={openPdp}
        />
      )}

      {loginOpen && (
        <LoginModal
          demoUser={demoUser}
          onClose={() => setLoginOpen(false)}
          onSignIn={(user) => {
            setDemoUser(user);
            setLoginOpen(false);
            showToast('Signed in as Demo User');
          }}
          onSignOut={() => {
            setDemoUser(null);
            setLoginOpen(false);
            showToast('Signed out');
          }}
        />
      )}

      {sellWizardOpen && (
        <SellWizardModal
          nextNumber={listings.length + 1}
          regionCode={regionCode}
          currency={currency}
          onClose={() => setSellWizardOpen(false)}
          onPublish={handlePublishItem}
        />
      )}

      {offerItem && (
        <OfferModal
          item={offerItem}
          currency={currency}
          onClose={() => setOfferItem(null)}
          onSubmit={(amt) => openChatWithOffer(offerItem, amt)}
        />
      )}

      {checkoutState && (
        <CheckoutModal
          item={checkoutState.item}
          initialPickup={checkoutState.pickup}
          currency={currency}
          onClose={() => setCheckoutState(null)}
          onComplete={() => {
            setCheckoutState(null);
            showToast('Order placed! Empty Wabi Crate™ dispatching to seller.');
          }}
        />
      )}

      {chatItem && (
        <SellerChatDrawer
          item={chatItem}
          messages={
            chatHistory[chatItem.id] || [
              {
                from: 'seller',
                text: `Hi! Happy to answer any questions about ${chatItem.title}.`,
              },
            ]
          }
          onSend={(text) => {
            setChatHistory((prev) => {
              const existing = prev[chatItem.id] || [
                {
                  from: 'seller',
                  text: `Hi! Happy to answer any questions about ${chatItem.title}.`,
                },
              ];
              return {
                ...prev,
                [chatItem.id]: [
                  ...existing,
                  { from: 'buyer', text },
                  {
                    from: 'seller',
                    text: 'Thanks for your message! Yes, this specimen is available for Wabi Crate™ shipping or local pickup.',
                  },
                ],
              };
            });
          }}
          onClose={() => setChatItem(null)}
        />
      )}

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#09090B] text-white px-5 py-3 rounded-full shadow-xl text-sm font-medium flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#00B67A]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// VIEW A — HOMEPAGE
// ============================================================================
function HomeView({
  listings,
  regionConfig,
  currency,
  savedIds,
  onToggleSave,
  onSelect,
  onOpenHub,
  onOpenShop,
  onOpenSell,
  onNavigate,
  onShowToast,
}) {
  const newlyListed = useMemo(() => listings.slice(0, 5), [listings]);
  const toolsAndCareItems = useMemo(
    () => listings.filter((i) => i.category === 'Tools & Care' || i.category === 'Suiseki').slice(0, 5),
    [listings]
  );
  const highDemandItems = useMemo(
    () => listings.filter((i) => i.highDemand).slice(0, 5),
    [listings]
  );
  const primaryHubs = [
    MARKETPLACE_CONFIG.hubs.bonsai,
    MARKETPLACE_CONFIG.hubs.suiseki,
    MARKETPLACE_CONFIG.hubs.orchids,
  ];

  return (
    <div className="space-y-16">
      {/* Hero + 3 Core Oriental Art Hub Entry Cards (Bonsai, Suiseki, Orchids) */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 pt-8 sm:pt-12">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F6F6F7] border border-[#E5E7EB] text-xs font-semibold text-[#111111] mb-4">
            <span>{regionConfig.flag}</span>
            <span>
              {regionConfig.label} Feed · {regionConfig.phytoZone}
            </span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-[-0.03em] text-[#09090B] leading-[1.04]">
            {MARKETPLACE_CONFIG.hero.headline}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#4B5563] leading-relaxed max-w-2xl">
            {MARKETPLACE_CONFIG.hero.subtitle}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenSell}
              className="px-6 py-3 rounded-lg bg-[#09090B] hover:bg-[#27272A] text-white text-sm font-semibold transition-colors"
            >
              {MARKETPLACE_CONFIG.hero.primaryCta}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('how-it-works')}
              className="px-6 py-3 rounded-lg bg-white hover:bg-[#F6F6F7] text-[#111111] border border-[#D1D5DB] text-sm font-semibold transition-colors"
            >
              {MARKETPLACE_CONFIG.hero.secondaryCta}
            </button>
          </div>
        </div>

        {/* 3 Category Hub Entry Cards (Bonsai / Suiseki / Orchids) with Real Photography */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {primaryHubs.map((hub) => (
            <div
              key={hub.id}
              onClick={() => onOpenHub(hub.id)}
              className={`group relative h-64 rounded-2xl overflow-hidden cursor-pointer bg-gradient-to-br ${hub.accentTone} p-6 flex flex-col justify-between text-white border border-black/10`}
            >
              {hub.heroImage && (
                <img
                  src={hub.heroImage}
                  alt={hub.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-55 group-hover:scale-105 transition-transform duration-500"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/25" />
              <div className="relative z-10 flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-md bg-white/20 backdrop-blur-xs text-xs font-bold tracking-tight">
                  {hub.brandBadge}
                </span>
                {hub.badge && (
                  <span className="px-2 py-0.5 rounded bg-[#00B67A] text-white text-[10px] font-bold">
                    {hub.badge}
                  </span>
                )}
              </div>
              <div className="relative z-10 flex items-end justify-between">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight">{hub.title}</h2>
                  <div className="text-xs text-white/80 mt-1">{hub.count}</div>
                </div>
                <span className="px-3.5 py-2 rounded-lg bg-white text-[#09090B] text-xs font-semibold inline-flex items-center gap-1 group-hover:bg-[#F3F4F6]">
                  Explore <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newly Listed 5-Column Grid */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-[-0.02em]">Newly Listed</h2>
            <p className="text-xs text-[#6B7280] mt-0.5">
              Prioritizing {regionConfig.flag} {regionConfig.label} domestic specimens &amp; globally exempt stones/tools
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenShop({}, '')}
            className="text-sm font-semibold hover:underline inline-flex items-center gap-1"
          >
            See all <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {newlyListed.map((item) => (
            <ProductCard
              key={item.id}
              item={item}
              currency={currency}
              isSaved={savedIds.includes(item.id)}
              onToggleSave={onToggleSave}
              onSelect={onSelect}
            />
          ))}
        </div>
      </section>

      {/* Full-Width Promo Banner: wabi.workshop (Tools, Wire, Jin Liquid & Cut Pastes) */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6">
        <div className="relative rounded-2xl overflow-hidden bg-[#111827] text-white p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <img
            src="/images/bonsai-tools-wire.jpg"
            alt="Forged Japanese bonsai cutters, copper wire, Jin liquid and cut pastes"
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          />
          <div className="relative z-10 max-w-xl">
            <span className="text-xs font-bold tracking-wider uppercase text-[#34D399]">
              wabi.workshop · Tools, Wire &amp; Care
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] mt-2">
              Forged Steel, Copper Wire &amp; Jin Liquids.
            </h2>
            <p className="text-sm sm:text-base text-white/85 mt-2.5 leading-relaxed">
              Shop Masakuni concave cutters, kiln-annealed copper wire coils, Kinsei Jin lime
              sulfur, Kiyonal cut pastes, Tokoname pots and Hard Akadama — shipped globally in
              magnetic blade-guard &amp; hazmat-sealed packs.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenHub('tools')}
            className="relative z-10 px-6 py-3 rounded-lg bg-white text-[#09090B] hover:bg-[#F3F4F6] text-sm font-semibold shrink-0"
          >
            Explore Tools &amp; Care
          </button>
        </div>
      </section>

      {/* Featured Tools, Care & Suiseki */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-5">
          <h2 className="text-xl sm:text-2xl font-bold tracking-[-0.02em]">
            Tools, Wire, Jin Care &amp; Suiseki
          </h2>
          <button
            type="button"
            onClick={() => onOpenHub('tools')}
            className="text-sm font-semibold hover:underline inline-flex items-center gap-1"
          >
            See all <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {toolsAndCareItems.map((item) => (
            <ProductCard
              key={item.id}
              item={item}
              currency={currency}
              isSaved={savedIds.includes(item.id)}
              onToggleSave={onToggleSave}
              onSelect={onSelect}
            />
          ))}
        </div>
      </section>

      {/* High Demand Row */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-[-0.02em]">High Demand</h2>
            <p className="text-sm text-[#6B7280] mt-0.5">
              Most-watched bonsai, suiseki, orchids &amp; master tools right now.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenShop({ highDemandOnly: true }, '')}
            className="text-sm font-semibold hover:underline inline-flex items-center gap-1"
          >
            See all <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {highDemandItems.map((item) => (
            <ProductCard
              key={item.id}
              item={item}
              currency={currency}
              isSaved={savedIds.includes(item.id)}
              onToggleSave={onToggleSave}
              onSelect={onSelect}
            />
          ))}
        </div>
      </section>

      {/* Universal 3-Column Buyer Protection Strip */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6">
        <div className="rounded-2xl bg-[#F6F6F7] border border-[#E5E7EB] p-7 sm:p-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-white border border-[#E5E7EB] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-[#00B67A]" />
              </div>
              <h3 className="text-base font-bold">Escrow Payment Protection</h3>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                Your payment is held safely in escrow until delivery and condition are
                confirmed.
              </p>
            </div>
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-white border border-[#E5E7EB] flex items-center justify-center">
                <Truck className="w-5 h-5 text-[#111111]" />
              </div>
              <h3 className="text-base font-bold">Insured Shipping or Local Pickup</h3>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                Tracked, insured doorstep delivery or zero-fee local handoff—your choice.
              </p>
            </div>
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-white border border-[#E5E7EB] flex items-center justify-center">
                <Clock className="w-5 h-5 text-[#111111]" />
              </div>
              <h3 className="text-base font-bold">Verified Return &amp; Dispute Resolution</h3>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                48-hour inspection window with dedicated in-app mediation if anything is off.
              </p>
            </div>
          </div>
          <div className="mt-7 pt-5 border-t border-[#E5E7EB]">
            <button
              type="button"
              onClick={() => onNavigate('buyer-protection')}
              className="text-sm font-semibold text-[#111111] hover:underline inline-flex items-center gap-1.5"
            >
              Learn about Buyer Protection <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Dark 3-Step Seller Block */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6">
        <div className="rounded-2xl bg-[#09090B] text-white p-8 sm:p-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em]">
              Sell once. Reach verified buyers.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/75 leading-relaxed">
              One streamlined listing flow with automatic pricing guidance, escrow security,
              and hassle-free payouts.
            </p>
          </div>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                n: '1',
                t: 'List in minutes',
                d: 'Add photos, condition, and specs. Use our fair price estimator to price right.',
              },
              {
                n: '2',
                t: 'Ship insured or hand off locally',
                d: 'The buyer pays into escrow first. Ship with our insured label or meet locally.',
              },
              {
                n: '3',
                t: 'Get paid safely on delivery',
                d: 'Payout is released straight to your account once delivery is confirmed.',
              },
            ].map((s) => (
              <div key={s.n} className="p-5 rounded-xl bg-white/5 border border-white/10">
                <div className="w-8 h-8 rounded-lg bg-white text-[#09090B] font-bold text-sm flex items-center justify-center">
                  {s.n}
                </div>
                <h3 className="font-bold text-base mt-4">{s.t}</h3>
                <p className="text-sm text-white/70 mt-1.5 leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onOpenSell}
              className="px-7 py-3 rounded-lg bg-white text-[#09090B] hover:bg-[#F3F4F6] text-sm font-semibold"
            >
              Start selling
            </button>
            <button
              type="button"
              onClick={() => onNavigate('fees')}
              className="px-6 py-3 rounded-lg border border-white/25 text-white hover:bg-white/10 text-sm font-semibold"
            >
              See fee calculator
            </button>
          </div>
        </div>
      </section>

      {/* Trust & Generic Verified Reviews */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xl font-bold">Excellent</span>
            <TrustStars size={20} />
            <span className="text-sm text-[#4B5563]">
              <strong className="text-[#111111]">4.8 / 5</strong> · based on verified
              marketplace reviews
            </span>
          </div>
          <div className="inline-flex items-center gap-1.5 text-sm font-bold text-[#00B67A]">
            <ShieldCheck className="w-5 h-5" />
            Verified Reviews
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {MARKETPLACE_CONFIG.reviews.map((rev) => (
            <div
              key={rev.id}
              className="p-5 rounded-xl bg-[#F6F6F7] border border-[#E5E7EB] flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <TrustStars size={14} />
                  <span className="text-[11px] text-[#6B7280]">{rev.date}</span>
                </div>
                <h3 className="text-sm font-bold">{rev.title}</h3>
                <p className="text-xs text-[#4B5563] mt-1.5 leading-relaxed">{rev.body}</p>
              </div>
              <div className="text-xs font-semibold">{rev.author}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Mobile App / Alerts Promo Slot */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6">
        <div className="rounded-2xl bg-[#F6F6F7] border border-[#E5E7EB] p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em]">
              Instant alerts &amp; mobile access.
            </h2>
            <p className="text-sm text-[#4B5563]">
              Get notified the moment a matching listing drops, negotiate offers on the go,
              and track insured deliveries in real time.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onShowToast('App Store link placeholder')}
              className="px-5 py-2.5 rounded-lg bg-[#09090B] text-white text-xs font-semibold hover:bg-[#27272A]"
            >
              App Store
            </button>
            <button
              type="button"
              onClick={() => onShowToast('Google Play link placeholder')}
              className="px-5 py-2.5 rounded-lg bg-white border border-[#D1D5DB] text-[#111111] text-xs font-semibold hover:bg-[#F3F4F6]"
            >
              Google Play
            </button>
          </div>
        </div>
      </section>

      {/* Quick-Shop Links Strip */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 pt-6 border-t border-[#E5E7EB]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-sm font-bold mb-3">Shop by Budget</h3>
            <ul className="space-y-2">
              {MARKETPLACE_CONFIG.budgets.map((b) => (
                <li key={b.label}>
                  <button
                    type="button"
                    onClick={() => onOpenShop({ maxPrice: Number(b.maxPrice) }, '')}
                    className="text-sm text-[#4B5563] hover:text-[#111111] hover:underline"
                  >
                    {b.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold mb-3">Top Categories</h3>
            <ul className="space-y-2">
              {MARKETPLACE_CONFIG.categories
                .filter((c) => c.id !== 'More')
                .map((c) => (
                  <li key={c.id}>
                    <button
                      type="button"
                      onClick={() => onOpenShop({ categories: [c.id] }, '')}
                      className="text-sm text-[#4B5563] hover:text-[#111111] hover:underline"
                    >
                      {c.label}
                    </button>
                  </li>
                ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold mb-3">Top Brands / Makers</h3>
            <ul className="space-y-2">
              {MARKETPLACE_CONFIG.brands.map((b) => (
                <li key={b}>
                  <button
                    type="button"
                    onClick={() => onOpenShop({ brands: [b] }, '')}
                    className="text-sm text-[#4B5563] hover:text-[#111111] hover:underline"
                  >
                    {b}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// VIEW B — CATEGORY HUB VIEW
// ============================================================================
function CategoryHubView({
  hubId,
  listings,
  currency,
  savedIds,
  onToggleSave,
  onSelect,
  onOpenHub,
  onOpenShop,
  onOpenSell,
}) {
  const hub = MARKETPLACE_CONFIG.hubs[hubId] || MARKETPLACE_CONFIG.hubs.bonsai;
  const hubItems = useMemo(
    () => listings.filter((i) => i.category === hub.categoryFilter),
    [listings, hub.categoryFilter]
  );
  const otherHubs = Object.values(MARKETPLACE_CONFIG.hubs).filter((h) => h.id !== hub.id);

  return (
    <div className="space-y-14">
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 pt-8">
        <div
          className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${hub.accentTone} text-white p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8`}
        >
          {hub.heroImage && (
            <img
              src={hub.heroImage}
              alt={hub.title}
              className="absolute inset-0 w-full h-full object-cover opacity-30"
            />
          )}
          <div className="relative z-10 max-w-xl">
            <span className="inline-flex px-3 py-1 rounded-md bg-white/15 text-xs font-extrabold">
              {hub.brandBadge}
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] mt-4">
              {hub.heroHeadline}
            </h1>
            <p className="text-sm sm:text-base text-white/80 mt-3 leading-relaxed">
              {hub.heroSub}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onOpenShop({ categories: [hub.categoryFilter] }, '')}
                className="px-6 py-3 rounded-lg bg-white text-[#09090B] hover:bg-[#F3F4F6] text-sm font-semibold"
              >
                {hub.shopCta}
              </button>
              <button
                type="button"
                onClick={onOpenSell}
                className="px-6 py-3 rounded-lg border border-white/25 text-white hover:bg-white/10 text-sm font-semibold"
              >
                Sell in {hub.categoryFilter}
              </button>
            </div>
          </div>
          <div className="text-right hidden md:block">
            <div className="text-3xl font-extrabold">{hub.count}</div>
            <div className="text-xs text-white/70 mt-1">100% Buyer Protected</div>
          </div>
        </div>
      </section>

      {/* Subcategory Quick Chips */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6">
        <h2 className="text-lg font-bold mb-3.5">Subcategories</h2>
        <div className="flex flex-wrap gap-2.5">
          {hub.subcategories.map((sub) => (
            <button
              key={sub}
              type="button"
              onClick={() =>
                onOpenShop(
                  { categories: [hub.categoryFilter], subcategories: [sub] },
                  ''
                )
              }
              className="px-4 py-2.5 rounded-xl bg-[#F6F6F7] hover:bg-[#09090B] hover:text-white border border-[#E5E7EB] text-sm font-semibold transition-colors"
            >
              {sub}
            </button>
          ))}
        </div>
      </section>

      {/* Top Brands Strip */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6">
        <h2 className="text-lg font-bold mb-3.5">Top Brands / Makers</h2>
        <div className="flex flex-wrap gap-2.5">
          {MARKETPLACE_CONFIG.brands.map((brand) => (
            <button
              key={brand}
              type="button"
              onClick={() =>
                onOpenShop({ categories: [hub.categoryFilter], brands: [brand] }, '')
              }
              className="px-4 py-2 rounded-full bg-white hover:border-[#111111] border border-[#E5E7EB] text-xs font-semibold"
            >
              {brand}
            </button>
          ))}
        </div>
      </section>

      {/* Curated Hub Listings */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-5">
          <h2 className="text-xl sm:text-2xl font-bold">Curated in {hub.categoryFilter}</h2>
          <button
            type="button"
            onClick={() => onOpenShop({ categories: [hub.categoryFilter] }, '')}
            className="text-sm font-semibold hover:underline inline-flex items-center gap-1"
          >
            View full catalog <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {hubItems.map((item) => (
            <ProductCard
              key={item.id}
              item={item}
              currency={currency}
              isSaved={savedIds.includes(item.id)}
              onToggleSave={onToggleSave}
              onSelect={onSelect}
            />
          ))}
        </div>
      </section>

      {/* Other Hubs */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6">
        <h2 className="text-lg font-bold mb-4">Explore other hubs</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {otherHubs.map((oh) => (
            <div
              key={oh.id}
              onClick={() => onOpenHub(oh.id)}
              className={`rounded-2xl bg-gradient-to-br ${oh.accentTone} text-white p-6 flex items-center justify-between cursor-pointer`}
            >
              <div>
                <div className="text-xs font-bold text-white/75">{oh.brandBadge}</div>
                <div className="text-xl font-bold mt-1">{oh.title}</div>
              </div>
              <span className="px-3.5 py-2 rounded-lg bg-white text-[#09090B] text-xs font-semibold">
                Explore
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// VIEW C — FILTERABLE SHOP / CATALOG VIEW + LIVE MARKET SUMMARY
// ============================================================================
function ShopView({
  listings,
  allListings,
  currency,
  filters,
  setFilters,
  brandSearch,
  setBrandSearch,
  sortBy,
  setSortBy,
  savedIds,
  onToggleSave,
  onSelect,
  onGoHome,
  mobileFiltersOpen,
  setMobileFiltersOpen,
}) {
  const [summaryOpen, setSummaryOpen] = useState(true);

  const toggleArr = (key, val) => {
    setFilters((prev) => ({
      ...prev,
      [key]: prev[key].includes(val)
        ? prev[key].filter((x) => x !== val)
        : [...prev[key], val],
    }));
  };

  const clearAll = () => {
    setFilters({
      categories: [],
      subcategories: [],
      brands: [],
      sizes: [],
      conditions: [],
      delivery: [],
      maxPrice: 6000,
      highDemandOnly: false,
    });
  };

  const brandCounts = useMemo(() => {
    const map = {};
    allListings.forEach((i) => {
      map[i.brand] = (map[i.brand] || 0) + 1;
    });
    return map;
  }, [allListings]);

  const allSubcategories = useMemo(
    () => Array.from(new Set(allListings.map((i) => i.subcategory))),
    [allListings]
  );

  // Dynamic Market Summary & Brand Price Table
  const marketStats = useMemo(() => {
    if (!listings.length) return null;
    const prices = listings.map((i) => i.priceEur).sort((a, b) => a - b);
    const avg = Math.round(prices.reduce((s, p) => s + p, 0) / prices.length);
    const byBrand = {};
    listings.forEach((i) => {
      if (!byBrand[i.brand]) byBrand[i.brand] = [];
      byBrand[i.brand].push(i.priceEur);
    });
    const brandRows = Object.entries(byBrand)
      .map(([brand, arr]) => {
        const s = [...arr].sort((a, b) => a - b);
        const brandAvg = Math.round(s.reduce((a, b) => a + b, 0) / s.length);
        return { brand, count: s.length, avg: brandAvg, min: s[0], max: s[s.length - 1] };
      })
      .sort((a, b) => b.count - a.count);

    return { min: prices[0], max: prices[prices.length - 1], avg, brandRows };
  }, [listings]);

  const activePills = [];
  filters.categories.forEach((v) =>
    activePills.push({ label: v, onRemove: () => toggleArr('categories', v) })
  );
  filters.subcategories.forEach((v) =>
    activePills.push({ label: v, onRemove: () => toggleArr('subcategories', v) })
  );
  filters.brands.forEach((v) =>
    activePills.push({ label: v, onRemove: () => toggleArr('brands', v) })
  );
  filters.sizes.forEach((v) =>
    activePills.push({ label: v, onRemove: () => toggleArr('sizes', v) })
  );
  filters.conditions.forEach((v) =>
    activePills.push({ label: v, onRemove: () => toggleArr('conditions', v) })
  );
  if (filters.delivery.includes('pickup')) {
    activePills.push({
      label: 'Local Pickup',
      onRemove: () => toggleArr('delivery', 'pickup'),
    });
  }
  if (filters.maxPrice < 6000) {
    activePills.push({
      label: `Max ${formatPrice(filters.maxPrice, currency)}`,
      onRemove: () => setFilters((p) => ({ ...p, maxPrice: 6000 })),
    });
  }
  if (filters.highDemandOnly) {
    activePills.push({
      label: 'High Demand',
      onRemove: () => setFilters((p) => ({ ...p, highDemandOnly: false })),
    });
  }

  const sidebar = (
    <div className="space-y-5 text-sm">
      <Accordion title="Category" defaultOpen>
        <div className="space-y-2">
          {MARKETPLACE_CONFIG.categories
            .filter((c) => c.id !== 'More')
            .map((c) => (
              <label key={c.id} className="flex items-center gap-2.5 cursor-pointer text-[13px]">
                <input
                  type="checkbox"
                  checked={filters.categories.includes(c.id)}
                  onChange={() => toggleArr('categories', c.id)}
                  className="w-4 h-4 accent-[#111111]"
                />
                <span>{c.label}</span>
              </label>
            ))}
        </div>
      </Accordion>

      <Accordion title="Subcategory">
        <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
          {allSubcategories.map((sub) => (
            <label key={sub} className="flex items-center gap-2.5 cursor-pointer text-[13px]">
              <input
                type="checkbox"
                checked={filters.subcategories.includes(sub)}
                onChange={() => toggleArr('subcategories', sub)}
                className="w-4 h-4 accent-[#111111]"
              />
              <span>{sub}</span>
            </label>
          ))}
        </div>
      </Accordion>

      <Accordion title="Species / Maker" defaultOpen>
        <input
          type="text"
          value={brandSearch}
          onChange={(e) => setBrandSearch(e.target.value)}
          placeholder="Search species or maker..."
          className="w-full px-3 py-1.5 mb-2.5 text-xs rounded-lg bg-[#F6F6F7] outline-none"
        />
        <div className="space-y-2">
          {MARKETPLACE_CONFIG.brands
            .filter((b) => b.toLowerCase().includes(brandSearch.toLowerCase()))
            .map((brand) => (
              <label
                key={brand}
                className="flex items-center justify-between cursor-pointer text-[13px]"
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={filters.brands.includes(brand)}
                    onChange={() => toggleArr('brands', brand)}
                    className="w-4 h-4 accent-[#111111]"
                  />
                  <span>{brand}</span>
                </span>
                <span className="text-xs text-[#6B7280] tabular-nums">
                  {brandCounts[brand] || 0}
                </span>
              </label>
            ))}
        </div>
      </Accordion>

      <Accordion title="Price Range" defaultOpen>
        <div className="p-3 rounded-xl bg-[#F6F6F7]">
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-[#6B7280]">Max price</span>
            <span className="font-bold tabular-nums">
              {formatPrice(filters.maxPrice, currency)}
            </span>
          </div>
          <input
            type="range"
            min="100"
            max="6000"
            step="100"
            value={filters.maxPrice}
            onChange={(e) =>
              setFilters((p) => ({ ...p, maxPrice: Number(e.target.value) }))
            }
            className="w-full accent-[#111111]"
          />
        </div>
      </Accordion>

      <Accordion title="Condition" defaultOpen>
        <div className="space-y-2">
          {MARKETPLACE_CONFIG.conditions.map((c) => (
            <label key={c} className="flex items-center gap-2.5 cursor-pointer text-[13px]">
              <input
                type="checkbox"
                checked={filters.conditions.includes(c)}
                onChange={() => toggleArr('conditions', c)}
                className="w-4 h-4 accent-[#111111]"
              />
              <span>{c}</span>
            </label>
          ))}
        </div>
      </Accordion>

      <Accordion title="Size / Variant">
        <div className="flex flex-wrap gap-1.5">
          {MARKETPLACE_CONFIG.sizes.map((sz) => {
            const active = filters.sizes.includes(sz);
            return (
              <button
                key={sz}
                type="button"
                onClick={() => toggleArr('sizes', sz)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${
                  active
                    ? 'bg-[#111111] text-white border-[#111111]'
                    : 'bg-white text-[#111111] border-[#E5E7EB]'
                }`}
              >
                {sz}
              </button>
            );
          })}
        </div>
      </Accordion>

      <Accordion title="Delivery">
        <div className="space-y-2">
          <label className="flex items-center gap-2.5 cursor-pointer text-[13px]">
            <input
              type="checkbox"
              checked={filters.delivery.includes('shipping')}
              onChange={() => toggleArr('delivery', 'shipping')}
              className="w-4 h-4 accent-[#111111]"
            />
            <span>Insured Shipping</span>
          </label>
          <label className="flex items-center gap-2.5 cursor-pointer text-[13px]">
            <input
              type="checkbox"
              checked={filters.delivery.includes('pickup')}
              onChange={() => toggleArr('delivery', 'pickup')}
              className="w-4 h-4 accent-[#111111]"
            />
            <span>Local Pickup (€0 fee)</span>
          </label>
        </div>
      </Accordion>
    </div>
  );

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 pt-6">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-1.5 text-xs text-[#6B7280] mb-3">
        <button type="button" onClick={onGoHome} className="hover:text-[#111111]">
          Home
        </button>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#111111] font-medium">
          {filters.categories[0] || 'All Listings'}
        </span>
      </div>

      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[#E5E7EB]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em]">
            {filters.categories.length === 1
              ? filters.categories[0]
              : 'All Marketplace Listings'}
          </h1>
          <p className="text-sm text-[#6B7280] mt-1 tabular-nums">
            {listings.length} {listings.length === 1 ? 'listing' : 'listings'} found
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#E5E7EB] text-xs font-semibold"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Filters {activePills.length > 0 && `(${activePills.length})`}
          </button>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3.5 py-2 rounded-lg border border-[#E5E7EB] text-xs font-semibold bg-white outline-none cursor-pointer"
          >
            <option value="newest">Sort: Newest</option>
            <option value="price_asc">Sort: Price: Low to High</option>
            <option value="price_desc">Sort: Price: High to Low</option>
            <option value="popular">Sort: Most Popular</option>
          </select>
        </div>
      </div>

      {/* Active Filter Chips */}
      {activePills.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 py-4">
          {activePills.map((pill) => (
            <span
              key={pill.label}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F6F6F7] text-xs font-medium"
            >
              {pill.label}
              <button type="button" onClick={pill.onRemove}>
                <X className="w-3.5 h-3.5 text-[#6B7280] hover:text-[#111111]" />
              </button>
            </span>
          ))}
          <button
            type="button"
            onClick={clearAll}
            className="text-xs font-semibold underline ml-1"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Main 2-Column Catalog */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="hidden lg:block lg:col-span-3 sticky top-32 max-h-[calc(100vh-140px)] overflow-y-auto pr-2">
          {sidebar}
        </aside>

        <div className="lg:col-span-9 space-y-10">
          {listings.length === 0 ? (
            <div className="py-16 text-center rounded-2xl bg-[#F6F6F7] border border-[#E5E7EB]">
              <h3 className="text-lg font-bold">No listings match your filters</h3>
              <p className="text-sm text-[#6B7280] mt-1">
                Try resetting filters or expanding your price range.
              </p>
              <button
                type="button"
                onClick={clearAll}
                className="mt-5 px-6 py-2.5 rounded-lg bg-[#09090B] text-white text-sm font-semibold"
              >
                Reset all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-7">
              {listings.map((item) => (
                <ProductCard
                  key={item.id}
                  item={item}
                  currency={currency}
                  isSaved={savedIds.includes(item.id)}
                  onToggleSave={onToggleSave}
                  onSelect={onSelect}
                />
              ))}
            </div>
          )}

          {/* Collapsible Live Market Summary & Brand/Maker Price Table */}
          {marketStats && (
            <div className="rounded-2xl bg-[#F6F6F7] border border-[#E5E7EB] overflow-hidden">
              <button
                type="button"
                onClick={() => setSummaryOpen((s) => !s)}
                className="w-full px-6 py-4 flex items-center justify-between text-left"
              >
                <div>
                  <h2 className="text-base font-bold">
                    Live Market Summary &amp; Brand Price Table
                  </h2>
                  <p className="text-xs text-[#6B7280]">
                    Dynamically computed from {listings.length} filtered listings
                  </p>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-[#6B7280] transition-transform ${
                    summaryOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {summaryOpen && (
                <div className="px-6 pb-6 space-y-5">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="p-4 rounded-xl bg-white border border-[#E5E7EB]">
                      <div className="text-xs text-[#6B7280]">Average Price</div>
                      <div className="text-lg font-extrabold tabular-nums mt-0.5">
                        {formatPrice(marketStats.avg, currency)}
                      </div>
                    </div>
                    <div className="p-4 rounded-xl bg-white border border-[#E5E7EB]">
                      <div className="text-xs text-[#6B7280]">Min – Max Range</div>
                      <div className="text-lg font-extrabold tabular-nums mt-0.5">
                        {formatPrice(marketStats.min, currency)} –{' '}
                        {formatPrice(marketStats.max, currency)}
                      </div>
                    </div>
                    <div className="p-4 rounded-xl bg-white border border-[#E5E7EB]">
                      <div className="text-xs text-[#6B7280]">Active Listings</div>
                      <div className="text-lg font-extrabold tabular-nums mt-0.5">
                        {listings.length}
                      </div>
                    </div>
                  </div>

                  <div className="overflow-x-auto bg-white rounded-xl border border-[#E5E7EB]">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-[#F6F6F7] text-xs text-[#6B7280] border-b border-[#E5E7EB]">
                        <tr>
                          <th className="px-4 py-3 font-semibold">Brand / Maker</th>
                          <th className="px-4 py-3 font-semibold">Listings</th>
                          <th className="px-4 py-3 font-semibold">Avg Price</th>
                          <th className="px-4 py-3 font-semibold">Range</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E5E7EB]">
                        {marketStats.brandRows.map((row) => (
                          <tr
                            key={row.brand}
                            onClick={() =>
                              setFilters((p) => ({ ...p, brands: [row.brand] }))
                            }
                            className="hover:bg-[#F6F6F7] cursor-pointer"
                          >
                            <td className="px-4 py-3 font-semibold hover:underline">
                              {row.brand}
                            </td>
                            <td className="px-4 py-3 tabular-nums text-[#4B5563]">
                              {row.count}
                            </td>
                            <td className="px-4 py-3 tabular-nums font-medium">
                              {formatPrice(row.avg, currency)}
                            </td>
                            <td className="px-4 py-3 tabular-nums text-[#059669] font-medium">
                              {formatPrice(row.min, currency)} –{' '}
                              {formatPrice(row.max, currency)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex justify-end lg:hidden">
          <div className="w-full max-w-sm bg-white h-full flex flex-col">
            <div className="px-5 py-4 border-b border-[#E5E7EB] flex items-center justify-between">
              <span className="font-bold">Filters</span>
              <button type="button" onClick={() => setMobileFiltersOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 overflow-y-auto flex-1">{sidebar}</div>
            <div className="p-4 border-t border-[#E5E7EB] flex gap-2">
              <button
                type="button"
                onClick={clearAll}
                className="flex-1 py-2.5 rounded-lg border border-[#E5E7EB] text-xs font-semibold"
              >
                Clear all
              </button>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="flex-1 py-2.5 rounded-lg bg-[#09090B] text-white text-xs font-semibold"
              >
                Show {listings.length}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Accordion({ title, defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-[#E5E7EB] pb-4">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between text-left font-semibold text-[13px] text-[#111111]"
      >
        <span>{title}</span>
        <ChevronDown
          className={`w-4 h-4 text-[#6B7280] transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && <div className="mt-3">{children}</div>}
    </div>
  );
}

// ============================================================================
// VIEW D — TWO-COLUMN PRODUCT DETAIL PAGE (PDP)
// ============================================================================
function ProductDetailView({
  item,
  allListings,
  currency,
  isSaved,
  onToggleSave,
  onGoHome,
  onOpenShop,
  onSelect,
  onBuyNow,
  onMakeOffer,
  onAskQuestion,
  onOpenBuyerProtection,
  onShare,
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [showOriginal, setShowOriginal] = useState(false);
  const [pickupMode, setPickupMode] = useState(false);
  const [showFeeBreakdown, setShowFeeBreakdown] = useState(false);

  useEffect(() => {
    setActiveIdx(0);
    setShowOriginal(false);
    setPickupMode(false);
  }, [item.id]);

  const photos = item.photos || [{ label: 'Photo 1 · Front', tone: 'from-[#F4F4F5] to-[#E4E4E7]' }];
  const discount = getDiscountPct(item.priceEur, item.msrpEur);
  const bpFee = calcBuyerProtectionEur(item.priceEur, pickupMode);
  const shippingCost = pickupMode ? 0 : item.shippingEur;

  // Dynamic Price Analysis
  const ratio = item.priceEur / (item.marketAvgEur || item.priceEur);
  const dealLabel =
    ratio <= 0.94 ? 'Below Market' : ratio <= 1.06 ? 'Fair Price' : 'Above Market';
  const gaugePct = Math.min(90, Math.max(12, Math.round((ratio - 0.75) * 160)));

  const similarItems = useMemo(
    () =>
      allListings
        .filter((x) => x.id !== item.id && x.category === item.category)
        .slice(0, 5),
    [allListings, item]
  );

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 pt-5">
      {/* Breadcrumbs + Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-1.5 text-xs text-[#6B7280]">
          <button type="button" onClick={onGoHome} className="hover:text-[#111111]">
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <button
            type="button"
            onClick={() => onOpenShop({ categories: [item.category] }, '')}
            className="hover:text-[#111111]"
          >
            {item.category}
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#111111] font-medium">{item.title}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleSave(item.id)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E5E7EB] hover:border-[#111111] text-xs font-semibold"
          >
            <Heart
              className={`w-3.5 h-3.5 ${
                isSaved ? 'fill-[#EF4444] text-[#EF4444]' : ''
              }`}
            />
            {isSaved ? 'Saved' : 'Save'}
          </button>
          <button
            type="button"
            onClick={onShare}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E5E7EB] hover:border-[#111111] text-xs font-semibold"
          >
            <Share2 className="w-3.5 h-3.5" />
            Share
          </button>
        </div>
      </div>

      {/* 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* LEFT COLUMN (7 cols) */}
        <div className="lg:col-span-7 space-y-8">
          {/* Multi-Image Gallery */}
          <div>
            <div className="relative aspect-[4/3] rounded-2xl border border-[#E5E7EB] overflow-hidden">
              <PlaceholderPhoto
                number={item.number}
                category={item.category}
                image={photos[activeIdx]?.image || item.image}
                angleLabel={photos[activeIdx]?.label}
                tone={photos[activeIdx]?.tone}
              />
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/95 border border-[#E5E7EB] text-xs font-semibold hover:bg-white"
              >
                <ZoomIn className="w-3.5 h-3.5" />
                {activeIdx + 1} / {photos.length}
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIdx((i) => (i === 0 ? photos.length - 1 : i - 1))
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/95 border border-[#E5E7EB] flex items-center justify-center"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIdx((i) => (i === photos.length - 1 ? 0 : i + 1))
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/95 border border-[#E5E7EB] flex items-center justify-center"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* 4 Thumbnails */}
            <div className="grid grid-cols-4 gap-2.5 mt-3">
              {photos.map((p, idx) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all ${
                    activeIdx === idx ? 'border-[#111111]' : 'border-[#E5E7EB] opacity-75'
                  }`}
                >
                  <PlaceholderPhoto
                    number={item.number}
                    category={item.category}
                    image={p.image || item.image}
                    tone={p.tone}
                    compact
                  />
                </button>
              ))}
            </div>
          </div>

          {/* 4-Tile Key Highlights Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { icon: Sparkles, label: 'Condition', val: item.condition },
              { icon: Ruler, label: 'Size / Variant', val: item.size },
              { icon: Calendar, label: 'Year', val: item.year },
              { icon: Tag, label: 'Brand / Maker', val: item.brand },
            ].map((h) => (
              <div
                key={h.label}
                className="p-3.5 rounded-xl bg-[#F6F6F7] border border-[#E5E7EB] space-y-1"
              >
                <h.icon className="w-4 h-4 text-[#6B7280]" />
                <div className="text-[11px] text-[#6B7280]">{h.label}</div>
                <div className="text-xs font-bold text-[#111111] truncate">{h.val}</div>
              </div>
            ))}
          </div>

          {/* Seller Description + Translate Toggle */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <h2 className="text-lg font-bold">Seller Description</h2>
              <button
                type="button"
                onClick={() => setShowOriginal((s) => !s)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4B5563] hover:text-[#111111]"
              >
                <Languages className="w-3.5 h-3.5" />
                {showOriginal ? 'Translate to English' : 'Show original text'}
              </button>
            </div>
            <p className="text-sm text-[#374151] leading-relaxed bg-[#F6F6F7] p-5 rounded-xl border border-[#E5E7EB]">
              {showOriginal ? item.originalDescription : item.description}
            </p>
          </div>

          {/* Full Specifications Table */}
          <div>
            <h2 className="text-lg font-bold mb-3.5">Full Specifications</h2>
            <div className="grid grid-cols-2 gap-x-6 gap-y-3 p-5 rounded-xl bg-[#F6F6F7] border border-[#E5E7EB] text-sm">
              {[
                ['Category', item.category],
                ['Subcategory', item.subcategory],
                ['Brand / Maker', item.brand],
                ['Condition', item.condition],
                ['Size / Variant', item.size],
                ['Year', item.year],
                ['Spec A', item.specA],
                ['Spec B', item.specB],
                ['Location', item.location],
              ].map(([k, v]) => (
                <div key={k}>
                  <div className="text-xs text-[#6B7280]">{k}</div>
                  <div className="font-semibold text-[#111111]">{v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Price Analysis Gauge */}
          <div className="p-6 rounded-xl border border-[#E5E7EB] bg-white">
            <div className="flex items-center justify-between mb-1.5">
              <h2 className="text-base font-bold">Price Analysis</h2>
              <span className="px-2.5 py-0.5 rounded bg-[#DCFCE7] text-[#15803D] text-xs font-bold">
                {dealLabel}
              </span>
            </div>
            <p className="text-sm text-[#4B5563]">
              Estimated market average:{' '}
              <strong className="text-[#111111]">
                {formatPrice(item.marketAvgEur, currency)}
              </strong>{' '}
              (Original retail: {formatPrice(item.msrpEur, currency)}).
            </p>
            <div className="mt-5 relative">
              <div className="h-2.5 w-full rounded-full overflow-hidden flex">
                <div className="w-1/3 bg-[#00B67A]" />
                <div className="w-1/3 bg-[#FACC15]" />
                <div className="w-1/3 bg-[#EF4444]" />
              </div>
              <div
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-[#09090B] border-2 border-white shadow"
                style={{ left: `${gaugePct}%` }}
              />
              <div className="flex justify-between text-[11px] text-[#6B7280] mt-2 font-medium">
                <span>Below Market</span>
                <span>Fair Price</span>
                <span>Above Market</span>
              </div>
            </div>
          </div>

          {/* Seller Profile Card */}
          <div className="p-5 rounded-2xl border border-[#E5E7EB] bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-full bg-[#09090B] text-white font-bold flex items-center justify-center shrink-0">
                S
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-bold">{item.seller.name}</span>
                  {item.seller.verified && (
                    <CheckCircle2 className="w-4 h-4 text-[#00B67A]" />
                  )}
                </div>
                <div className="text-xs text-[#6B7280]">
                  {item.location} · Responds in {item.seller.responseTime}
                </div>
                <div className="flex items-center gap-1 text-xs mt-0.5">
                  <Star className="w-3.5 h-3.5 fill-[#00B67A] text-[#00B67A]" />
                  <span className="font-semibold">{item.seller.rating}</span>
                  <span className="text-[#6B7280]">({item.seller.reviews} reviews)</span>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={onAskQuestion}
              className="px-4 py-2.5 rounded-lg border border-[#E5E7EB] hover:border-[#111111] text-xs font-semibold inline-flex items-center justify-center gap-1.5"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              Message Seller
            </button>
          </div>
        </div>

        {/* RIGHT STICKY COLUMN (5 cols) */}
        <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-4">
          <div className="p-6 rounded-2xl border border-[#E5E7EB] bg-white space-y-5">
            <div>
              <div className="flex items-center justify-between text-xs text-[#6B7280]">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> {item.location}
                </span>
                <span>Updated {item.updatedAt}</span>
              </div>
              <div className="text-xs font-semibold text-[#6B7280] mt-2">
                {item.brand} · {item.category}
              </div>
              <h1 className="text-2xl font-extrabold tracking-[-0.02em] mt-0.5">
                {item.title}
              </h1>
            </div>

            {/* Price + Expandable Fee Breakdown */}
            <div className="pt-4 border-t border-[#E5E7EB]">
              <div className="flex items-baseline flex-wrap gap-2">
                <span className="text-3xl font-extrabold tabular-nums">
                  {formatPrice(item.priceEur, currency)}
                </span>
                <span className="text-xs text-[#6B7280]">incl.</span>
                {item.msrpEur > item.priceEur && (
                  <span className="text-sm text-[#9CA3AF] line-through tabular-nums">
                    {formatPrice(item.msrpEur, currency)}
                  </span>
                )}
                {discount > 0 && (
                  <span className="px-2 py-0.5 rounded bg-[#DCFCE7] text-[#15803D] text-xs font-bold">
                    -{discount}%
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => setShowFeeBreakdown((s) => !s)}
                className="mt-1.5 text-xs text-[#4B5563] hover:text-[#111111] inline-flex items-center gap-1 underline decoration-dotted"
              >
                <Info className="w-3.5 h-3.5" />
                incl. Buyer Protection fee (Free with local pickup)
              </button>

              {showFeeBreakdown && (
                <div className="mt-3 p-3.5 rounded-xl bg-[#F6F6F7] text-xs space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-[#4B5563]">Listing price</span>
                    <span className="font-semibold tabular-nums">
                      {formatPrice(item.priceEur, currency)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#4B5563]">Buyer Protection</span>
                    <span className="font-semibold tabular-nums">
                      {bpFee === 0 ? 'Free' : formatPrice(bpFee, currency)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#4B5563]">
                      {pickupMode ? 'Local Pickup' : 'Insured Shipping'}
                    </span>
                    <span className="font-semibold tabular-nums">
                      {shippingCost === 0 ? 'Free' : formatPrice(shippingCost, currency)}
                    </span>
                  </div>
                  <div className="pt-1.5 border-t border-[#E5E7EB] flex justify-between font-bold">
                    <span>Estimated Total</span>
                    <span className="tabular-nums">
                      {formatPrice(item.priceEur + bpFee + shippingCost, currency)}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Delivery Toggle */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setPickupMode(false)}
                className={`p-3 rounded-xl border text-left transition-colors ${
                  !pickupMode
                    ? 'border-[#111111] bg-[#F6F6F7]'
                    : 'border-[#E5E7EB] bg-white'
                }`}
              >
                <div className="text-xs font-bold">Insured Shipping</div>
                <div className="text-[11px] text-[#6B7280] mt-0.5 tabular-nums">
                  {formatPrice(item.shippingEur, currency)}
                </div>
              </button>
              <button
                type="button"
                onClick={() => setPickupMode(true)}
                className={`p-3 rounded-xl border text-left transition-colors ${
                  pickupMode
                    ? 'border-[#111111] bg-[#F6F6F7]'
                    : 'border-[#E5E7EB] bg-white'
                }`}
              >
                <div className="text-xs font-bold">Local Pickup</div>
                <div className="text-[11px] text-[#00B67A] font-semibold mt-0.5">
                  Free (€0 fees)
                </div>
              </button>
            </div>

            {/* Primary CTAs */}
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => onBuyNow(pickupMode)}
                className="w-full py-3.5 rounded-lg bg-[#09090B] hover:bg-[#27272A] text-white text-sm font-semibold transition-colors"
              >
                Buy Now
              </button>
              <button
                type="button"
                onClick={onMakeOffer}
                className="w-full py-3.5 rounded-lg bg-white hover:bg-[#F6F6F7] text-[#111111] border border-[#111111] text-sm font-semibold transition-colors"
              >
                Make an Offer
              </button>
              <button
                type="button"
                onClick={onAskQuestion}
                className="w-full py-2.5 rounded-lg bg-[#F6F6F7] hover:bg-[#E5E7EB] text-[#111111] text-xs font-semibold transition-colors"
              >
                Message Seller
              </button>
            </div>
          </div>

          {/* Buyer Protection Guarantee Checklist */}
          <div className="p-5 rounded-2xl bg-[#F6F6F7] border border-[#E5E7EB] text-xs space-y-2.5">
            <div className="font-bold text-[#111111] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#00B67A]" />
              Buyer Protection Guarantee
            </div>
            <ul className="space-y-1.5 text-[#4B5563]">
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#00B67A]" /> Payment held safely in escrow
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#00B67A]" /> 48-hour inspection window on delivery
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#00B67A]" /> Full refund if item does not match listing
              </li>
            </ul>
            <button
              type="button"
              onClick={onOpenBuyerProtection}
              className="font-semibold text-[#111111] underline pt-1 inline-block"
            >
              Read full policy
            </button>
          </div>
        </div>
      </div>

      {/* Similar Listings */}
      {similarItems.length > 0 && (
        <section className="mt-16 pt-12 border-t border-[#E5E7EB]">
          <h2 className="text-xl font-bold mb-5">Similar Listings</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {similarItems.map((sim) => (
              <ProductCard
                key={sim.id}
                item={sim}
                currency={currency}
                isSaved={false}
                onToggleSave={onToggleSave}
                onSelect={onSelect}
              />
            ))}
          </div>
        </section>
      )}

      {/* Fullscreen Lightbox Zoom */}
      {zoomOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setZoomOpen(false)}
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white text-[#111111] flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl"
          >
            <PlaceholderPhoto
              number={item.number}
              category={item.category}
              image={photos[activeIdx]?.image || item.image}
              angleLabel={photos[activeIdx]?.label}
              tone={photos[activeIdx]?.tone}
            />
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// VIEW E1 — BUYER PROTECTION PAGE
// ============================================================================
function BuyerProtectionView({ onGoHome, onOpenShop }) {
  return (
    <div className="max-w-[1050px] mx-auto px-4 sm:px-6 pt-10 space-y-12">
      <div>
        <button
          type="button"
          onClick={onGoHome}
          className="text-xs font-semibold text-[#6B7280] hover:text-[#111111] mb-4 inline-block"
        >
          ← Back to Home
        </button>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DCFCE7] text-[#15803D] text-xs font-bold">
          <ShieldCheck className="w-3.5 h-3.5" /> 100% Buyer Protection
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] mt-3">
          Protected from checkout to delivery.
        </h1>
        <p className="text-base text-[#4B5563] mt-3 max-w-2xl">
          Every order is safeguarded by escrow payments, insured courier shipping, verified
          seller checks, and a 48-hour inspection window.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[
          {
            n: '01',
            t: 'Escrow Payment',
            d: 'Funds are held securely by the platform—never sent directly to the seller until you confirm.',
          },
          {
            n: '02',
            t: 'Insured Shipping',
            d: 'Every shipped order is tracked and insured against transit loss or damage.',
          },
          {
            n: '03',
            t: '48h Inspection & Dispute Resolution',
            d: 'Inspect your item for 48 hours. Open a claim in-app if anything differs from the listing.',
          },
        ].map((s) => (
          <div key={s.n} className="p-6 rounded-2xl bg-[#F6F6F7] border border-[#E5E7EB]">
            <div className="text-xs font-extrabold text-[#00B67A]">{s.n}</div>
            <h3 className="text-base font-bold mt-2">{s.t}</h3>
            <p className="text-sm text-[#4B5563] mt-1.5 leading-relaxed">{s.d}</p>
          </div>
        ))}
      </div>

      <div>
        <button
          type="button"
          onClick={onOpenShop}
          className="px-6 py-3 rounded-lg bg-[#09090B] text-white text-sm font-semibold"
        >
          Browse Protected Listings
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// VIEW E2 — FEES EXPLAINED + INTERACTIVE FEE & PAYOUT CALCULATOR
// ============================================================================
function FeesExplainedView({ currency, onGoHome, onOpenSell }) {
  const [calcPrice, setCalcPrice] = useState(500);
  const buyerFee = calcBuyerProtectionEur(calcPrice, false);
  const sellerFee = calcSellerCommissionEur(calcPrice);
  const netPayout = Math.max(0, calcPrice - sellerFee);

  return (
    <div className="max-w-[1050px] mx-auto px-4 sm:px-6 pt-10 space-y-10">
      <div>
        <button
          type="button"
          onClick={onGoHome}
          className="text-xs font-semibold text-[#6B7280] hover:text-[#111111] mb-4 inline-block"
        >
          ← Back to Home
        </button>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em]">
          Transparent fees. No surprises.
        </h1>
        <p className="text-base text-[#4B5563] mt-3 max-w-2xl">
          Listing is always free. Buyer Protection is 3.5% + €2 (free with local pickup), and
          seller commission is 5% only when your item sells.
        </p>
      </div>

      {/* Interactive Calculator */}
      <div className="p-6 sm:p-8 rounded-2xl bg-[#F6F6F7] border border-[#E5E7EB] space-y-6">
        <div className="flex items-center gap-2">
          <Calculator className="w-5 h-5" />
          <h2 className="text-lg font-bold">Interactive Fee &amp; Payout Calculator</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="space-y-3">
            <label className="block text-xs font-semibold">Listing Price (€)</label>
            <input
              type="number"
              min="10"
              value={calcPrice}
              onChange={(e) => setCalcPrice(Math.max(0, Number(e.target.value)))}
              className="w-full px-4 py-3 rounded-lg bg-white border border-[#E5E7EB] text-lg font-bold tabular-nums outline-none"
            />
            <input
              type="range"
              min="50"
              max="3000"
              step="25"
              value={Math.min(3000, calcPrice)}
              onChange={(e) => setCalcPrice(Number(e.target.value))}
              className="w-full accent-[#111111]"
            />
          </div>

          <div className="p-5 rounded-xl bg-white border border-[#E5E7EB] space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-[#4B5563]">Buyer Total (incl. Protection)</span>
              <span className="font-bold tabular-nums">
                {formatPrice(calcPrice + buyerFee, currency)}
              </span>
            </div>
            <div className="flex justify-between text-xs text-[#6B7280]">
              <span>Buyer Protection Fee (3.5% + €2)</span>
              <span className="tabular-nums">{formatPrice(buyerFee, currency)}</span>
            </div>
            <div className="pt-3 border-t border-[#E5E7EB] flex justify-between">
              <span className="text-[#4B5563]">Seller Commission (5%)</span>
              <span className="font-semibold tabular-nums">
                -{formatPrice(sellerFee, currency)}
              </span>
            </div>
            <div className="flex justify-between text-base font-extrabold text-[#00B67A]">
              <span>Seller Net Payout</span>
              <span className="tabular-nums">{formatPrice(netPayout, currency)}</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenSell}
          className="px-6 py-3 rounded-lg bg-[#09090B] text-white text-sm font-semibold"
        >
          List an Item for Free
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// VIEW E3 — HOW IT WORKS PAGE (TABBED BUYING VS SELLING)
// ============================================================================
function HowItWorksView({ onGoHome, onOpenShop, onOpenSell }) {
  const [tab, setTab] = useState('buying');

  const steps =
    tab === 'buying'
      ? [
          {
            n: '01',
            t: 'Find an item & pay into escrow',
            d: 'Buy instantly or send an offer. Your payment stays in escrow until delivery is confirmed.',
          },
          {
            n: '02',
            t: 'Track insured delivery or pick up',
            d: 'Follow tracked courier shipping to your door, or choose zero-fee local pickup.',
          },
          {
            n: '03',
            t: '48-hour inspection window',
            d: 'Verify condition at home before funds are released to the seller.',
          },
        ]
      : [
          {
            n: '01',
            t: 'Create a listing in minutes',
            d: 'Choose category, specs, and price with our built-in Fair Price Estimator.',
          },
          {
            n: '02',
            t: 'Accept a secured order',
            d: 'The buyer pays into escrow first so your payout is guaranteed before you ship.',
          },
          {
            n: '03',
            t: 'Ship & receive payout',
            d: 'Use the prepaid insured label or hand off locally. Funds release on confirmation.',
          },
        ];

  return (
    <div className="max-w-[1000px] mx-auto px-4 sm:px-6 pt-10 space-y-10">
      <div>
        <button
          type="button"
          onClick={onGoHome}
          className="text-xs font-semibold text-[#6B7280] hover:text-[#111111] mb-4 inline-block"
        >
          ← Back to Home
        </button>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em]">
          How {MARKETPLACE_CONFIG.brandName} works
        </h1>
        <div className="mt-6 inline-flex p-1 rounded-xl bg-[#F6F6F7] border border-[#E5E7EB]">
          <button
            type="button"
            onClick={() => setTab('buying')}
            className={`px-5 py-2 rounded-lg text-sm font-semibold ${
              tab === 'buying' ? 'bg-[#09090B] text-white' : 'text-[#4B5563]'
            }`}
          >
            Buying Process
          </button>
          <button
            type="button"
            onClick={() => setTab('selling')}
            className={`px-5 py-2 rounded-lg text-sm font-semibold ${
              tab === 'selling' ? 'bg-[#09090B] text-white' : 'text-[#4B5563]'
            }`}
          >
            Selling Process
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {steps.map((s) => (
          <div key={s.n} className="p-6 rounded-2xl bg-[#F6F6F7] border border-[#E5E7EB]">
            <div className="text-xs font-extrabold text-[#00B67A]">{s.n}</div>
            <h3 className="text-base font-bold mt-2">{s.t}</h3>
            <p className="text-sm text-[#4B5563] mt-1.5 leading-relaxed">{s.d}</p>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={tab === 'buying' ? onOpenShop : onOpenSell}
        className="px-6 py-3 rounded-lg bg-[#09090B] text-white text-sm font-semibold"
      >
        {tab === 'buying' ? 'Start Browsing' : 'Start Selling'}
      </button>
    </div>
  );
}

// ============================================================================
// INTERACTIVE MODALS & DRAWERS
// ============================================================================
function WishlistDrawer({ items, currency, onClose, onRemove, onSelect }) {
  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex justify-end" onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl"
      >
        <div className="px-6 py-5 border-b border-[#E5E7EB] flex items-center justify-between">
          <h2 className="text-lg font-bold">Wishlist ({items.length})</h2>
          <button type="button" onClick={onClose}>
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {items.length === 0 ? (
            <div className="py-16 text-center text-sm text-[#6B7280]">
              No saved listings yet. Click the heart on any listing to save it here.
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                onClick={() => onSelect(item)}
                className="flex items-center gap-3 p-3 rounded-xl border border-[#E5E7EB] hover:border-[#111111] cursor-pointer"
              >
                <div className="w-16 h-16 rounded-lg overflow-hidden border border-[#E5E7EB] shrink-0">
                  <PlaceholderPhoto
                    number={item.number}
                    category={item.category}
                    image={item.photos?.[0]?.image || item.image}
                    compact
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-[#6B7280]">{item.brand}</div>
                  <div className="text-sm font-semibold truncate">{item.title}</div>
                  <div className="text-sm font-bold mt-0.5 tabular-nums">
                    {formatPrice(item.priceEur, currency)}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemove(item.id);
                  }}
                  className="p-2 text-[#6B7280] hover:text-[#EF4444]"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

function LoginModal({ demoUser, onClose, onSignIn, onSignOut }) {
  const [email, setEmail] = useState('demo@marketplace.example');
  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-white rounded-2xl p-7 shadow-2xl space-y-5"
      >
        <div className="flex items-center justify-between">
          <span className="text-xl font-black tracking-[-0.04em]">
            {MARKETPLACE_CONFIG.brandName}
          </span>
          <button type="button" onClick={onClose}>
            <X className="w-5 h-5" />
          </button>
        </div>

        {demoUser ? (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[#F6F6F7] flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#09090B] text-white font-bold flex items-center justify-center">
                D
              </div>
              <div>
                <div className="font-bold text-sm">{demoUser.name}</div>
                <div className="text-xs text-[#6B7280]">{demoUser.email}</div>
              </div>
            </div>
            <button
              type="button"
              onClick={onSignOut}
              className="w-full py-3 rounded-lg border border-[#E5E7EB] text-sm font-semibold hover:bg-[#F6F6F7]"
            >
              Sign out
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSignIn({ name: 'Demo User', email });
            }}
            className="space-y-3"
          >
            <h2 className="text-xl font-bold">Log in or sign up</h2>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-[#E5E7EB] text-sm outline-none"
            />
            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-[#09090B] hover:bg-[#27272A] text-white text-sm font-semibold"
            >
              Continue as Demo User
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

function OfferModal({ item, currency, onClose, onSubmit }) {
  const [offerEur, setOfferEur] = useState(Math.round(item.priceEur * 0.9));
  const bpFee = calcBuyerProtectionEur(offerEur, false);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-white rounded-2xl p-6 shadow-2xl space-y-5"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">Make an Offer</h2>
          <button type="button" onClick={onClose}>
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[0.95, 0.9, 0.85].map((mult, idx) => {
            const val = Math.round(item.priceEur * mult);
            return (
              <button
                key={mult}
                type="button"
                onClick={() => setOfferEur(val)}
                className={`py-2.5 rounded-lg border text-xs font-semibold ${
                  offerEur === val
                    ? 'bg-[#09090B] text-white border-[#09090B]'
                    : 'border-[#E5E7EB]'
                }`}
              >
                <div>-{(idx + 1) * 5}%</div>
                <div className="tabular-nums opacity-80">{formatPrice(val, currency)}</div>
              </button>
            );
          })}
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Custom Offer (€)</label>
          <input
            type="number"
            value={offerEur}
            onChange={(e) => setOfferEur(Number(e.target.value))}
            className="w-full px-4 py-3 rounded-lg border border-[#E5E7EB] text-base font-bold tabular-nums outline-none"
          />
          <div className="text-xs text-[#6B7280] mt-1.5">
            Estimated total incl. Buyer Protection:{' '}
            <strong className="text-[#111111]">
              {formatPrice(offerEur + bpFee, currency)}
            </strong>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onSubmit(offerEur)}
          className="w-full py-3.5 rounded-lg bg-[#09090B] hover:bg-[#27272A] text-white text-sm font-semibold"
        >
          Submit Offer ({formatPrice(offerEur, currency)})
        </button>
      </div>
    </div>
  );
}

function CheckoutModal({ item, initialPickup, currency, onClose, onComplete }) {
  const [pickup, setPickup] = useState(initialPickup);
  const [confirmed, setConfirmed] = useState(false);

  const bpFee = calcBuyerProtectionEur(item.priceEur, pickup);
  const shipping = pickup ? 0 : item.shippingEur;
  const total = item.priceEur + bpFee + shipping;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-white rounded-2xl p-6 shadow-2xl space-y-5"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">
            {confirmed ? 'Order Confirmed' : 'Checkout Summary'}
          </h2>
          <button type="button" onClick={onClose}>
            <X className="w-5 h-5" />
          </button>
        </div>

        {confirmed ? (
          <div className="py-6 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-[#00B67A] mx-auto" />
            <h3 className="text-lg font-bold">Escrow Payment Secured!</h3>
            <p className="text-xs text-[#4B5563]">
              Your demo order for <strong>{item.title}</strong> (
              {formatPrice(total, currency)}) is protected by escrow until delivery is
              confirmed.
            </p>
            <button
              type="button"
              onClick={onComplete}
              className="mt-4 w-full py-3 rounded-lg bg-[#09090B] text-white text-sm font-semibold"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setPickup(false)}
                className={`py-2.5 rounded-lg border text-xs font-semibold ${
                  !pickup ? 'bg-[#09090B] text-white border-[#09090B]' : 'border-[#E5E7EB]'
                }`}
              >
                Insured Shipping
              </button>
              <button
                type="button"
                onClick={() => setPickup(true)}
                className={`py-2.5 rounded-lg border text-xs font-semibold ${
                  pickup ? 'bg-[#09090B] text-white border-[#09090B]' : 'border-[#E5E7EB]'
                }`}
              >
                Local Pickup (€0)
              </button>
            </div>

            <div className="p-4 rounded-xl bg-[#F6F6F7] space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-[#4B5563]">{item.title}</span>
                <span className="font-semibold tabular-nums">
                  {formatPrice(item.priceEur, currency)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#4B5563]">Buyer Protection</span>
                <span className="font-semibold tabular-nums">
                  {bpFee === 0 ? 'Free' : formatPrice(bpFee, currency)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#4B5563]">
                  {pickup ? 'Local Pickup' : 'Insured Shipping'}
                </span>
                <span className="font-semibold tabular-nums">
                  {shipping === 0 ? 'Free' : formatPrice(shipping, currency)}
                </span>
              </div>
              <div className="pt-2 border-t border-[#E5E7EB] flex justify-between font-bold text-base">
                <span>Total</span>
                <span className="tabular-nums">{formatPrice(total, currency)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setConfirmed(true)}
              className="w-full py-3.5 rounded-lg bg-[#09090B] hover:bg-[#27272A] text-white text-sm font-semibold flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" />
              Place Order (Demo) · {formatPrice(total, currency)}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function SellerChatDrawer({ item, messages, onSend, onClose }) {
  const [text, setText] = useState('');
  const quickReplies = [
    'Is this still available?',
    'Is local pickup possible?',
    'Can you share more details?',
  ];

  const submit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onSend(text.trim());
    setText('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex justify-end" onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl"
      >
        <div className="px-5 py-4 border-b border-[#E5E7EB] flex items-center justify-between">
          <div>
            <div className="text-sm font-bold">{item.seller.name}</div>
            <div className="text-xs text-[#6B7280]">{item.title}</div>
          </div>
          <button type="button" onClick={onClose}>
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F6F6F7]">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                m.from === 'buyer'
                  ? 'ml-auto bg-[#09090B] text-white'
                  : 'bg-white border border-[#E5E7EB]'
              }`}
            >
              {m.text}
            </div>
          ))}
        </div>

        <div className="px-3 pt-2.5 flex flex-wrap gap-1.5 border-t border-[#E5E7EB]">
          {quickReplies.map((qr) => (
            <button
              key={qr}
              type="button"
              onClick={() => onSend(qr)}
              className="px-2.5 py-1 rounded-full bg-[#F6F6F7] hover:bg-[#E5E7EB] text-[11px] font-medium"
            >
              {qr}
            </button>
          ))}
        </div>

        <form onSubmit={submit} className="p-3 flex gap-2">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write a message..."
            className="flex-1 px-4 py-2.5 rounded-lg bg-[#F6F6F7] text-xs outline-none"
          />
          <button
            type="submit"
            className="px-4 rounded-lg bg-[#09090B] text-white flex items-center justify-center"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

function SellWizardModal({ nextNumber, regionCode = 'US', currency, onClose, onPublish }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    category: 'Bonsai',
    subcategory: 'Pre-Bonsai',
    title: `Bonsai Specimen #${nextNumber}`,
    brand: 'Pinus thunbergii (Black Pine)',
    condition: 'In-Training / Wired',
    size: 'Chuhin (26–50cm)',
    year: 2016,
    specA: 'Height: 36 cm · Nebari: 12 cm',
    specB: 'Unglazed Tokoname Basin · Wabi Crate M',
    location: `${REGIONS[regionCode]?.label || 'United States'} (${regionCode})`,
    description: 'Healthy, vigorous specimen. Ready for Wabi Crate™ shipping or local pickup.',
    priceEur: 520,
  });

  const sellerFee = calcSellerCommissionEur(form.priceEur);
  const netPayout = Math.max(0, form.priceEur - sellerFee);

  const getCategoryPhoto = (cat) => {
    if (cat === 'Tools & Care') return '/images/bonsai-tools-wire.jpg';
    if (cat === 'Suiseki') return '/images/suiseki-mountain.jpg';
    if (cat === 'Orchids') return '/images/orchid-fukiran.jpg';
    return '/images/prebonsai-trident.jpg';
  };

  const getCrateInfo = (cat) => {
    if (cat === 'Tools & Care') return { name: 'Wabi Workshop Pack™', cost: 14 };
    if (cat === 'Suiseki') return { name: 'Wabi Stone Vault™', cost: 36 };
    if (cat === 'Orchids') return { name: 'Wabi Ran-Pod™', cost: 22 };
    return { name: 'Wabi Crate M (Pot-Lock™ + Hydro-Moss™)', cost: 45 };
  };

  const handlePublish = () => {
    const img = getCategoryPhoto(form.category);
    const crate = getCrateInfo(form.category);
    onPublish({
      id: `lst-${Date.now()}`,
      number: nextNumber,
      region: regionCode,
      phytoExempt: form.category === 'Suiseki' || form.category === 'Tools & Care',
      title: form.title,
      category: form.category,
      subcategory: form.subcategory,
      brand: form.brand,
      condition: form.condition,
      size: form.size,
      year: Number(form.year),
      specA: form.specA,
      specB: form.specB,
      crateName: crate.name,
      priceEur: Number(form.priceEur),
      msrpEur: Math.round(Number(form.priceEur) * 1.35),
      marketAvgEur: Math.round(Number(form.priceEur) * 1.08),
      location: form.location,
      shippingEur: crate.cost,
      localPickup: true,
      favorites: 1,
      highDemand: false,
      verified: true,
      updatedAt: 'Just now',
      seller: {
        name: 'Demo Collector (You)',
        rating: 5.0,
        reviews: 1,
        responseTime: '< 1 hour',
        verified: true,
      },
      originalLang: 'Seller Dossier',
      originalDescription: form.description,
      description: form.description,
      image: img,
      photos: [
        { label: 'Photo 1 · Front', image: img },
        { label: 'Photo 2 · Wabi Crate™', image: '/images/wabi-crate.jpg' },
        { label: 'Photo 3 · Detail', image: img },
        { label: 'Photo 4 · Verification', image: '/images/wabi-crate.jpg' },
      ],
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-white rounded-2xl p-6 sm:p-7 shadow-2xl space-y-5"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">
            Create Listing · Step {step} of 4
          </span>
          <button type="button" onClick={onClose}>
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === 1 && (
          <div className="space-y-3">
            <h2 className="text-xl font-bold">Category, Title &amp; Brand</h2>
            <div className="grid grid-cols-2 gap-3">
              <select
                value={form.category}
                onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                className="px-3 py-2.5 rounded-lg border border-[#E5E7EB] text-sm"
              >
                {MARKETPLACE_CONFIG.categories
                  .filter((c) => c.id !== 'More')
                  .map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
              </select>
              <select
                value={form.brand}
                onChange={(e) => setForm((f) => ({ ...f, brand: e.target.value }))}
                className="px-3 py-2.5 rounded-lg border border-[#E5E7EB] text-sm"
              >
                {MARKETPLACE_CONFIG.brands.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              placeholder="Listing Title"
              className="w-full px-3 py-2.5 rounded-lg border border-[#E5E7EB] text-sm"
            />
          </div>
        )}

        {step === 2 && (
          <div className="space-y-3">
            <h2 className="text-xl font-bold">Condition, Specs &amp; Location</h2>
            <div className="grid grid-cols-2 gap-3">
              <select
                value={form.condition}
                onChange={(e) => setForm((f) => ({ ...f, condition: e.target.value }))}
                className="px-3 py-2.5 rounded-lg border border-[#E5E7EB] text-sm"
              >
                {MARKETPLACE_CONFIG.conditions.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <select
                value={form.size}
                onChange={(e) => setForm((f) => ({ ...f, size: e.target.value }))}
                className="px-3 py-2.5 rounded-lg border border-[#E5E7EB] text-sm"
              >
                {MARKETPLACE_CONFIG.sizes.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <input
                type="number"
                value={form.year}
                onChange={(e) => setForm((f) => ({ ...f, year: e.target.value }))}
                placeholder="Year"
                className="px-3 py-2.5 rounded-lg border border-[#E5E7EB] text-sm"
              />
              <input
                type="text"
                value={form.location}
                onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
                placeholder="Location"
                className="px-3 py-2.5 rounded-lg border border-[#E5E7EB] text-sm"
              />
            </div>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              className="w-full px-3 py-2.5 rounded-lg border border-[#E5E7EB] text-sm"
            />
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Pricing &amp; Net Payout</h2>
            <div className="p-3.5 rounded-xl bg-[#DCFCE7]/70 text-xs">
              <div className="font-bold text-[#15803D]">Fair Price Estimator</div>
              <div className="text-sm font-extrabold text-[#111111] mt-0.5 tabular-nums">
                {formatPrice(form.priceEur * 0.92, currency)} –{' '}
                {formatPrice(form.priceEur * 1.1, currency)}
              </div>
            </div>
            <input
              type="number"
              value={form.priceEur}
              onChange={(e) => setForm((f) => ({ ...f, priceEur: Number(e.target.value) }))}
              className="w-full px-4 py-3 rounded-lg border border-[#E5E7EB] text-lg font-bold tabular-nums"
            />
            <div className="p-4 rounded-xl bg-[#F6F6F7] text-xs space-y-1.5">
              <div className="flex justify-between">
                <span>Seller Commission (5%)</span>
                <span className="tabular-nums">-{formatPrice(sellerFee, currency)}</span>
              </div>
              <div className="pt-1.5 border-t border-[#E5E7EB] flex justify-between font-bold text-sm text-[#00B67A]">
                <span>Your Net Payout</span>
                <span className="tabular-nums">{formatPrice(netPayout, currency)}</span>
              </div>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Photo Slots Preview &amp; Publish</h2>
            <div className="grid grid-cols-2 gap-3">
              {['Photo 1 · Front', 'Photo 2 · Detail', 'Photo 3 · Side', 'Photo 4 · Verification'].map(
                (label) => (
                  <div
                    key={label}
                    className="aspect-[4/3] rounded-xl overflow-hidden border border-[#E5E7EB]"
                  >
                    <PlaceholderPhoto
                      number={nextNumber}
                      category={form.category}
                      angleLabel={label}
                    />
                  </div>
                )
              )}
            </div>
          </div>
        )}

        <div className="flex justify-between pt-2">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s - 1)}
              className="px-5 py-2.5 rounded-lg border border-[#E5E7EB] text-xs font-semibold"
            >
              Back
            </button>
          ) : (
            <div />
          )}
          {step < 4 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s + 1)}
              className="px-6 py-2.5 rounded-lg bg-[#09090B] text-white text-xs font-semibold"
            >
              Continue
            </button>
          ) : (
            <button
              type="button"
              onClick={handlePublish}
              className="px-6 py-2.5 rounded-lg bg-[#09090B] hover:bg-[#27272A] text-white text-xs font-semibold"
            >
              Publish Listing
            </button>
          )}
        </div>
      </div>
    </div>
  );
}