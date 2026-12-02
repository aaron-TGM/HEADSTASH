import type { Metadata } from "next";

// The brand one-pager as a web page: the same copy as the printable version,
// laid out for a phone first because it is mostly opened from a text message.
// The "Download PDF" file is public/headstash-one-pager.pdf, rendered from
// print/one-pager.html (pnpm --filter headstash-b2b pdf:one-pager); change both together.

const TITLE = "You pulled them into the store. Now keep them.";
const DESCRIPTION =
  "Headstash is a retailer-agnostic loyalty program that gives cannabis brands a direct, real relationship with the people who actually purchase.";

export const metadata: Metadata = {
  title: "For cannabis brands",
  description: DESCRIPTION,
  alternates: { canonical: "/one-pager" },
  openGraph: {
    type: "website",
    siteName: "Headstash",
    title: TITLE,
    description: DESCRIPTION,
    url: "/one-pager",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Headstash - Own your customer.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/twitter-image"],
  },
  robots: { index: false, follow: true },
};

const STEPS = [
  {
    n: "01",
    title: "Take a photo or forward a receipt",
    body: "A photo of any dispensary receipt (a bad one is fine) or a forwarded delivery email.",
  },
  {
    n: "02",
    title: "We credit purchased products to your brand",
    body: "Each brand is credited for its products on the receipt. Customers can start a stash for your brand today, even before you join.",
  },
  {
    n: "03",
    title: "Reward real customers with merch, drops and access",
    body: "Customers opt in to your brand directly. Free for them; retailers set up nothing. Then you set up rewards for your customers' stashes.",
  },
];

const BENEFITS = [
  {
    title: "See who buys your brand",
    body: "What they bought, where, how often, how recently, and more. Export your customer data anytime.",
  },
  {
    title: "D2C marketing in Klaviyo",
    body: "Members and purchases sync to Klaviyo with segments and draft flows ready to turn on. No Klaviyo? We'll set it up with you.",
  },
  {
    title: "Drive loyal behavior",
    body: "Merch, drops, experiences and access, redeemed in your own online store. No demo-day guessing on shirt sizes.",
  },
];

const OTHER_REWARDS = [
  "$20 off their next apparel order",
  "Buy in December, free sticker pack on the next merch order",
  "Early access to a drop or a seat at a brand event",
];

const LABEL = "text-[11px] font-medium uppercase tracking-[0.14em]";

export default function OnePagerPage() {
  return (
    <div className="min-h-dvh bg-bone text-onyx">
      <header className="bg-onyx text-bone">
        <div className="mx-auto flex max-w-[880px] flex-col gap-5 px-4 pb-10 pt-6 sm:px-12 sm:pb-12 sm:pt-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <a href="/" className="flex items-center gap-2.5 text-bone no-underline">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/headstash-logo-hit.png"
                alt=""
                width={17}
                height={30}
                className="block h-[30px] w-auto"
              />
              <span className="font-blunt text-[22px] uppercase tracking-[0.04em]">
                Headstash
              </span>
            </a>
            <span className={`${LABEL} text-ochre`}>
              The loyalty layer for cannabis brands
            </span>
          </div>
          <h1 className="m-0 font-blunt text-[clamp(2.25rem,7vw,3.5rem)] font-normal uppercase leading-[0.95] tracking-[0.01em] [text-wrap:balance]">
            You pulled them into the store.{" "}
            <span className="block text-ochre">Now keep them.</span>
          </h1>
          <p className="m-0 max-w-[680px] text-[16px] leading-[1.55] sm:text-[17px]">
            You fund the deals, launch the products and send people to the
            shelf. The retailer keeps the customer.{" "}
            <strong className="font-medium">Headstash</strong> is a
            retailer-agnostic loyalty program that gives your brand a direct,
            real relationship with the people who actually purchase.
          </p>
          <a
            href="/headstash-one-pager.pdf"
            download="Headstash one-pager.pdf"
            className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-[4px] border border-bone px-4 text-[15px] font-medium text-bone no-underline hover:bg-ash"
          >
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 3v12m0 0-5-5m5 5 5-5M5 21h14" />
            </svg>
            Download PDF
          </a>
        </div>
      </header>

      <main className="mx-auto flex max-w-[880px] flex-col gap-10 px-4 py-10 sm:px-12 sm:py-12">
        <section className="flex flex-col gap-4" aria-labelledby="how">
          <h2 id="how" className={`${LABEL} m-0 text-ash`}>
            How it works
          </h2>
          <ol className="m-0 grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-3">
            {STEPS.map((s) => (
              <li
                key={s.n}
                className="flex flex-col gap-1.5 border-t-2 border-onyx pt-3"
              >
                <span className="font-blunt text-[26px] leading-none">{s.n}</span>
                <h3 className="m-0 text-[16px] font-medium leading-snug">
                  {s.title}
                </h3>
                <p className="m-0 text-[15px] leading-[1.5] text-ash">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="flex flex-col gap-4" aria-labelledby="gets">
          <h2 id="gets" className={`${LABEL} m-0 text-ash`}>
            What your brand gets
          </h2>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            {BENEFITS.map((b) => (
              <div
                key={b.title}
                className="flex flex-col gap-1.5 rounded-[4px] border border-fog bg-bone-alt p-4"
              >
                <h3 className="m-0 text-[16px] font-medium leading-snug">
                  {b.title}
                </h3>
                <p className="m-0 text-[15px] leading-[1.5] text-ash">{b.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 gap-6 rounded-[4px] bg-ochre p-5 text-onyx sm:grid-cols-2 sm:p-6">
          <div className="flex flex-col gap-2">
            <span className={LABEL}>
              Example Headstash reward
              <br />
              &ldquo;New strain launch&rdquo;
            </span>
            <h2 className="m-0 font-blunt text-[30px] font-normal uppercase leading-none">
              3 purchases. <span className="whitespace-nowrap">30 days.</span>
            </h2>
            <p className="m-0 text-[15px] leading-[1.5]">
              Buy the new strain as an 8th, a vape and a pre-roll within 30
              days, at any dispensary, at any price. Upload the receipts,{" "}
              <strong className="font-medium">
                unlock a limited-edition crewneck
              </strong>
              .
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <span className={LABEL}>Other rewards to run:</span>
            <ul className="m-0 flex flex-col gap-1 pl-4 text-[15px] leading-[1.5]">
              {OTHER_REWARDS.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="grid grid-cols-1 items-start gap-8 sm:grid-cols-2">
          <figure className="m-0 flex flex-col gap-2">
            <blockquote className="m-0 text-[16px] font-medium leading-[1.55]">
              &ldquo;At Kiva, the hardest thing to get was our own customer
              data. We drove people into stores and the retailer kept the
              relationship. Headstash lets brands keep the customers they
              earn.&rdquo;
            </blockquote>
            <figcaption className="text-[13px] font-medium text-ash">
              Aaron, founder
            </figcaption>
          </figure>
          <div className="flex flex-col gap-2 border-t-2 border-onyx pt-3">
            <span className={`${LABEL} text-ash`}>
              Founding partners · first 10 brands
            </span>
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="font-blunt text-[34px] uppercase leading-none">
                $1,500/mo
              </span>
              <span className="text-[14px] font-medium">flat, lifetime</span>
            </div>
            <p className="m-0 text-[15px] leading-[1.5] text-ash">
              Onboarding waived. Klaviyo setup included. No rev share, no
              per-receipt fees.
            </p>
            <a
              href="/#cta"
              className="cta-ochre mt-2 inline-flex min-h-[44px] items-center justify-center self-start rounded-[4px] px-5 text-[15px] font-medium no-underline"
            >
              Talk to us about your brand
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
