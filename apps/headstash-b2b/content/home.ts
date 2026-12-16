/**
 * getheadstash.com homepage copy.
 *
 * Matches the getheadstash-com-desktop.html / mobile.html mockups.
 * Never hardcode copy in JSX. Edit this file only.
 */

type LaunchPartnerLogo = {
  kind: "logo";
  label: string;
  logoSrc: string;
  logoAlt: string;
  value: string;
};

type LaunchPartnerText = {
  kind: "text";
  label: string;
  value: string;
};

type LaunchPartner = LaunchPartnerLogo | LaunchPartnerText;
type BridgeIntegration = {
  name: string;
  detail: string;
  dashed?: boolean;
};

export const home = {
  nav: {
    wordmark: "HEADSTASH",
    cta: { label: "Get started ↗", href: "#cta" },
  },
  hero: {
    eyebrow: "The loyalty layer for cannabis brands",
    headline: "Own your customer.",
    subcopy:
      "Headstash is the infrastructure that turns dispensary receipts into direct customer relationships. Your buyers upload. You see the data. Your Shopify merch moves. The retailer stays out of it.",
    primaryCta: { label: "Get started ↗", href: "#cta" },
    secondaryCta: { label: "See it working", href: "#how" },
  },
  gap: {
    eyebrow: "The gap",
    headline: "Your flower is everywhere. Your buyer is a stranger.",
    body: "California law puts retailers between you and your customer. Every dispensary loyalty tool - springbig, Alpine IQ, the rest - locks you out by design. We don't work around it. We replace it.",
  },
  howItWorks: {
    id: "how",
    eyebrow: "How it works",
    headline: "Receipt in. Relationship out.",
    steps: [
      {
        number: "01",
        title: "They upload",
        body: "Your customers snap a dispensary receipt. Your SKUs get attributed. They earn qualifying dollars against your brand.",
      },
      {
        number: "02",
        title: "You see it",
        body: "Every receipt, every buyer, every cross-retailer purchase lands in your admin. Retailers don't see it. You do.",
      },
      {
        number: "03",
        title: "Your merch moves",
        body: "Rewards pull from your existing Shopify. You tag the SKUs, set the rules, Headstash routes the redemption.",
      },
    ],
  },
  adminShowcase: {
    eyebrow: "Your side of it",
    headline: "The admin you'd actually use.",
    body: "Program KPIs, receipt review queue, cross-retailer insights, Shopify merch sync. Built for an operator who lives in it, not a stakeholder who glances at it weekly.",
    footnote: "Keyboard-first review. Fraud flags up front. Data export when you want it out.",
    kpis: [
      { label: "Receipts in", value: "1,247", delta: "+38% vs prior" },
      { label: "Approval rate", value: "89%", delta: "2.3s median" },
      { label: "Qualifying $", value: "$41.2k", delta: "+$12k in month" },
      { label: "Merch moved", value: "$8.6k", delta: "142 redemptions" },
    ],
    retailers: [
      { name: "Cookies Melrose", signups: "184" },
      { name: "Connected SF", signups: "147" },
      { name: "Harborside Oakland", signups: "128" },
      { name: "Catalyst Long Beach", signups: "93" },
    ],
  },
  configure: {
    eyebrow: "Fully configurable",
    headline: "Your program. Your rules.",
    intro:
      "Headstash doesn't prescribe what your loyalty program looks like. You configure every dimension of it. Defaults ship with onboarding - tune up or down.",
    cards: [
      {
        title: "Earn rules",
        body: "Flat 1:1 earning, SKU multipliers, receipt floors, lookback windows.",
      },
      {
        title: "Reward catalog",
        body: "Tag any Shopify product as redeemable. Set cost in qualifying dollars.",
      },
      {
        title: "Promos and triggers",
        body: "First-receipt coupons, spend thresholds, SKU bonuses, referrals. No code.",
      },
      {
        title: "Status and gating",
        body: "Run tiers if you want them. Skip them if you don't. Gate by spend, SKU, or invite.",
      },
      {
        title: "Voice and messaging",
        body: "Your SMS copy, your notification tone, your opt-in language.",
      },
      {
        title: "Data and export",
        body: "CSV, S3, Snowflake, API. The data is yours.",
      },
    ],
  },
  bridge: {
    eyebrow: "The bridge you've been missing",
    headline: "Your customer. In your stack.",
    body: "Every cannabis brand runs Shopify, Klaviyo, or something like them - for merch, for direct sales, for the buyers they already own. Every one of those tools is useless for your cannabis customer because you never had them in the first place. Headstash changes that. Every receipt upload is a customer landing in the CRM you already use.",
    integrations: [
      { name: "Klaviyo", detail: "Segments, flows, lists" },
      { name: "Shopify", detail: "Customer profiles" },
      { name: "Your warehouse", detail: "Snowflake, BigQuery, S3" },
      { name: "CSV export", detail: "Anywhere else you need it", dashed: true },
    ] satisfies BridgeIntegration[],
    syncPoints: [
      {
        title: "Phone + email",
        body: "Direct communication channels, consent captured, TCPA compliant.",
      },
      {
        title: "SKU history",
        body: "Which products, how often, what format. Segment buyers by actual preference.",
      },
      {
        title: "Retailer index",
        body: "Which dispensaries your customers actually shop at. Retargetable by geography.",
      },
      {
        title: "Purchase recency",
        body: "Who bought last week, last month, last quarter. Build winback flows that work.",
      },
    ],
    callout:
      "Headstash doesn't send your marketing. You do, through the tools you already pay for. Direct syncs to Klaviyo and Shopify. Export the CSV and take it anywhere else you need.",
  },
  campaign: {
    eyebrow: "What this unlocks",
    headline: "Coordinated campaigns from shelf to inbox.",
    body: "Launch a strain. Run a promo. Drop a limited edition. For the first time, your cannabis brand can orchestrate a multi-surface campaign the same way a mainstream DTC brand does - because for the first time, you own the customer.",
    example: {
      label: "Example campaign · Alien Labs",
      name: "Galaxy Glue · triple format",
      body: "New strain drop. Flower, pre-roll, vape. Limited-edition tee unlocks for buyers who collect all three formats inside 30 days.",
      config: "SKU-match · 3 formats · 30-day window",
    },
    channels: [
      {
        title: "Klaviyo · email campaign",
        when: "Day 0",
        body: "Sent to the Headstash-sourced segment inside Alien Labs' existing Klaviyo account.",
      },
      {
        title: "SMS · via retail co-op",
        when: "Day 3",
        body: "Headstash exports the segment. Alien Labs pushes it through retailer co-op SMS.",
      },
      {
        title: "In-store · retailer placement",
        when: "Day 0-30",
        body: "Shelf talkers, menu slots, budtender cards - QR deep-links to the campaign.",
      },
      {
        title: "Organic social · IG + TikTok",
        when: "Day 7, 14, 21",
        body: "Real-time campaign numbers from Headstash admin, posted organically.",
      },
    ],
    kpis: [
      { label: "Receipts submitted", value: "1,847" },
      { label: "Hit all 3 formats", value: "142" },
      { label: "Tees unlocked", value: "142" },
      { label: "Incremental revenue", value: "+$168k" },
    ],
    points: [
      {
        number: "01",
        title: "You set the rules once",
        body: "Configure the SKU-match promo in Headstash. Pick the three SKUs, the window, the reward. Done in five minutes.",
      },
      {
        number: "02",
        title: "You run the messaging",
        body: "Klaviyo email, SMS through retail co-ops, in-store signage, organic social. Same tools, same voice. Headstash doesn't touch your messaging.",
      },
      {
        number: "03",
        title: "Headstash handles the rest",
        body: "Receipt ingestion, SKU attribution, eligibility tracking, reward fulfillment. You watch the numbers move in real time.",
      },
    ],
  },
  category: {
    eyebrow: "Category",
    headline:
      "Not a dispensary tool. Not a consumer marketplace. Infrastructure for brands.",
    columns: [
      {
        label: "Retailer tools",
        body: "springbig, Alpine IQ, Flowhub. Great for dispensaries. Locked to you.",
        isHeadstash: false,
      },
      {
        label: "Consumer apps",
        body: "HighRewards. Third-party marketplace. Gift cards, not brand equity.",
        isHeadstash: false,
      },
      {
        label: "Headstash",
        body: "Brand-operated. Cross-retailer. Merch-routing. Infrastructure underneath.",
        isHeadstash: true,
      },
    ],
  },
  launchPartners: {
    eyebrow: "Launching 2026 with",
    headline: "California's most wanted flower.",
    partners: [
      {
        kind: "logo",
        label: "Partner 01",
        logoSrc: "/partners/alien-labs.png",
        logoAlt: "Alien Labs logo",
        value: "Locked in",
      },
      {
        kind: "logo",
        label: "Partner 02",
        logoSrc: "/partners/connected.png",
        logoAlt: "Connected logo",
        value: "Locked in",
      },
      {
        kind: "logo",
        label: "Partner 03",
        logoSrc: "/partners/oakfruitland-brand.png",
        logoAlt: "Oakfruitland logo",
        value: "Locked in",
      },
    ] satisfies LaunchPartner[],
  },
  pricing: {
    eyebrow: "Pricing",
    headline: "One price. $500 a month per brand.",
    intro:
      "One flat fee per brand, with nothing added on top. Headstash is live, so you can start now.",
    plan: {
      label: "Every brand · live now",
      price: "$500",
      cadence: "/ month per brand",
      tagline: "Flat platform fee. Nothing else.",
      covers: [
        "No onboarding fee. We handle the technical setup with you.",
        "No rev share and no per-receipt costs",
        "No annual contract. Cancel with 30 days' notice.",
        "No extra charge for Klaviyo setup and starter flows",
        "Running several brands? Ask us about multi-brand pricing.",
      ],
      cta: { label: "Get started ↗", href: "#cta" },
    },
    math: {
      label: "A year on Headstash",
      headline: "$6,000 a year. Nothing else.",
      body: "$500 x 12 months for one brand. No onboarding fee, no surprise invoices. You keep every dollar of merch revenue the program drives.",
    },
    faq: {
      eyebrow: "Pricing questions",
      items: [
        {
          question: "Does this compete with dispensary loyalty programs?",
          answer:
            "No. Headstash is a brand loyalty layer, not a store loyalty program. Dispensary programs reward customers for shopping at that store. Headstash rewards customers for buying your brand wherever they shop. The two run in parallel and neither interferes with the other. Most dispensaries want their shelves stocked with brands that drive their own customer engagement — a brand that brings activated, loyal customers into a store is a better shelf partner than one that does not.",
        },
        {
          question: "Can I use Headstash to activate at specific retailers?",
          answer:
            "Yes, and this is one of the more powerful things the platform enables. Because Headstash tracks which dispensaries your customers shop at, you can build targeted campaigns around specific retail partners. A brand can message its Headstash customers who regularly shop at Artist Tree and offer a bonus reward for buying a new SKU there during a launch window. The customer earns brand rewards through Headstash and Artist Tree loyalty points through their dispensary program simultaneously. For the retailer it drives incremental traffic and basket size on your SKUs. For your brand it deepens both the retail relationship and the direct customer relationship at the same time.",
        },
        {
          question: "Is there really no rev share?",
          answer:
            "None. $500 a month per brand, flat. No onboarding fee, no take-rate on redemptions, no per-receipt cost. You keep 100% of the merch revenue the program drives.",
        },
        {
          question: "Who pays for the merch that gets redeemed?",
          answer:
            "You do - it's your inventory out of your Shopify. Same merch economics as your IG store, just moving to a qualified, receipt-verified audience.",
        },
        {
          question: "Can I cancel?",
          answer:
            "Yes. There is no annual contract; cancel with 30 days' notice. Data export is included - if you leave, you leave with everything: receipts, users, ledger, redemptions. Your customer, your data.",
        },
      ],
    },
  },
  cta: {
    id: "cta",
    eyebrow: "Live now",
    headline: "Ready to own your customer?",
    body: "$500 a month per brand, flat. No onboarding fee, nothing else to pay.",
    inputPlaceholder: "you@brand.com",
    button: "Get started ↗",
    fallback: "Or email direct: hello@getheadstash.com",
  },
  footer: {
    wordmark: "HEADSTASH",
    attribution: "A Tuff Ghost Media product · © 2026",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "For buyers", href: "https://joinheadstash.com" },
    ],
  },
} as const;
