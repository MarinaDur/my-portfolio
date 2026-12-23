import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LinkArrow } from "@/components/Arrow";
import { Bento } from "@/components/Bento";
import { CtaTile } from "@/components/CtaTile";
import { Page } from "@/components/Page";
import { PageHeader } from "@/components/PageHeader";

const LIVE = "https://mybusymindco.com/";
const img = (name: string) => `/projects/mybusymindco/${name}.jpg`;

export const metadata: Metadata = {
  title: "MyBusyMindCo — case study",
  alternates: { canonical: "/work/mybusymindco" },
  description:
    "A WooCommerce store for printable planners and budget spreadsheets, designed, built and tested from scratch — slide-out cart, step-by-step PayPal checkout, customer accounts and a custom plugin.",
};

const facts = [
  ["Project type", "Self-initiated eCommerce project"],
  ["Role", "Design, development & testing"],
  ["Platform", "WordPress & WooCommerce"],
  ["Technologies", "PHP, JavaScript, HTML, CSS"],
  ["Custom development", "Child theme, plugin & interactive components"],
  ["Integrations", "PayPal Sandbox, MailerLite"],
];

const brief = [
  "Sell instant digital downloads — printable PDFs and Google Sheets / Excel trackers",
  "A calm, low-stimulus design for people with ADHD",
  "Help visitors find the right tool without browsing the whole shop",
  "Grow an email list with a free sampler",
  "Checkout for US customers only, with a clear route to Etsy for everyone else",
];

const built = [
  ["A full shop", "9 products in 4 categories, a discounted bundle, and instant downloads."],
  ["Product pages", "Image galleries, two colourways, “what’s inside” lists, cross-sells and a sticky add-to-cart bar on phones."],
  ["A slide-out cart", "Opens as soon as something is added, with the total and a “pairs well with” add-on."],
  ["Step-by-step checkout", "Email, billing, then payment — one step at a time, finishing in the PayPal pop-up."],
  ["Customer accounts", "Re-download your files any time. Past guest orders are linked to the account automatically."],
  ["My own plugin", "A small WordPress plugin I wrote for the product details on each product page."],
  ["Branded order emails", "Order and download emails that match the store, not WooCommerce’s defaults."],
  ["Its own domain", "Live on mybusymindco.com, with email delivery set up properly so order emails reach the inbox."],
];

const tested = [
  ["Every link", "Checked the links across the whole site, so no page leads to a dead end."],
  ["Phone, tablet & desktop", "Went through the pages at all three sizes, including the cart and checkout."],
  ["Logged-out checkout", "Walked every checkout path as a logged-out visitor — guest, and creating an account on the way."],
  ["A full test purchase", "Bought a product start to finish in PayPal’s sandbox, through to the download."],
  ["The email log", "Checked the email log to confirm the order and download emails were actually sent."],
  ["Page weight", "Reworked the images and cut the home page from 2.9 MB to 1.9 MB."],
];

const phones = [
  { src: "home-mobile-full", width: 780, height: 11378, caption: "Home — scroll for the whole page", alt: "The whole MyBusyMindCo home page on a phone, from the hero down to the footer", scroll: true },
  { src: "menu-mobile", width: 1170, height: 2532, caption: "The menu", alt: "The phone menu open: Shop, Free pages, About, FAQ and My account & downloads" },
  { src: "product-mobile-full", width: 780, height: 8304, caption: "Product page — scroll for the whole page", alt: "The whole ADHD Focus Planner product page on a phone", scroll: true },
  { src: "cart-mobile", width: 1170, height: 2532, caption: "The cart, as a bottom sheet", alt: "The cart sliding up from the bottom of a phone screen, with a Go to checkout button" },
];

const fullSizeLink =
  "inline-flex shrink-0 items-center gap-1.5 rounded-full border-[1.5px] border-ink py-0.5 pr-0.5 pl-2.5 text-[12.5px] font-bold whitespace-nowrap text-ink transition-colors hover:bg-cream";

type ShotProps = {
  src: string;
  alt: string;
  caption: string;
  /** Tailwind aspect ratio for the image frame, e.g. "aspect-[16/10]". */
  aspect: string;
  sizes: string;
  className?: string;
  preload?: boolean;
  /** On desktop, stretch to the height of the tile beside it (cropping the bottom) instead of keeping `aspect`. */
  stretch?: boolean;
  /** object-position, e.g. "object-left-top". */
  position?: string;
};

/** A screenshot in a rounded frame, with a caption and a link to the full-size image. */
function Shot({ src, alt, caption, aspect, sizes, className = "", preload, stretch, position = "object-top" }: ShotProps) {
  return (
    <figure className={`tile m-0 gap-2.5 p-2.5 lg:p-[clamp(10px,0.8438vw,16px)] ${className}`}>
      <div className={`relative overflow-hidden rounded-2xl bg-cream ${aspect} ${stretch ? "lg:aspect-auto lg:min-h-0 lg:flex-1" : ""}`}>
        <Image src={src} alt={alt} fill quality={90} sizes={sizes} preload={preload} className={`object-cover ${position}`} />
      </div>
      <figcaption className="flex items-center justify-between gap-3 px-2 pb-1 text-[14px] font-semibold text-ink-2 lg:text-[clamp(14px,0.95vw,17px)]">
        {caption}
        <a href={src} target="_blank" rel="noopener noreferrer" className={fullSizeLink}>
          Full size <LinkArrow glyph="↗" /><span className="sr-only"> screenshot (opens in a new tab)</span>
        </a>
      </figcaption>
    </figure>
  );
}

function Checklist({ items }: { items: string[][] }) {
  return (
    <ul className="m-0 grid list-none gap-x-6 gap-y-3.5 p-0 sm:grid-cols-2">
      {items.map(([title, text]) => (
        <li key={title} className="flex gap-3">
          <span aria-hidden="true" className="flex size-7 shrink-0 items-center justify-center rounded-full bg-leaf text-sm font-extrabold text-white">
            ✓
          </span>
          <div>
            <b className="display block text-[18px] leading-[1.1] lg:text-[clamp(18px,1.25vw,24px)]">{title}</b>
            <p className="mt-1 mb-0 text-[14.5px] text-ink-2 lg:text-[clamp(14.5px,0.95vw,17px)]">{text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function MyBusyMindCoPage() {
  return (
    <Page>
      <Link href="/work" className="mb-1 inline-flex items-center gap-2 text-[14px] font-semibold text-clay-deep hover:underline">
        <LinkArrow glyph="←" className="bg-clay-deep text-cream" /> All work
      </Link>
      <PageHeader
        title="MyBusyMindCo"
        accent="case study"
        intro="An online store for printable planners and budget spreadsheets, made for busy ADHD brains — designed, built and tested from scratch."
      />

      <Bento>
        <Shot
          src={img("home-desktop")}
          alt="MyBusyMindCo home page: “Calm tools for a busy, brilliant mind” next to a fan of planner pages"
          caption="Home page — the planner pages in the hero can be flipped through"
          aspect="aspect-[16/10]"
          sizes="(min-width: 900px) 58vw, 100vw"
          className="col-span-2 bg-sage-2 lg:col-span-7"
          stretch
          preload
        />

        <section className="tile col-span-2 gap-4 bg-ink text-light lg:col-span-5">
          <h2 className="label text-pink-b">The project</h2>
          <dl className="m-0 grid gap-0">
            {facts.map(([term, value]) => (
              <div key={term} className="grid grid-cols-[6.5em_minmax(0,1fr)] gap-3 border-t border-[#4a3a31] py-2.5">
                <dt className="text-[13.5px] text-mist">{term}</dt>
                <dd className="m-0 text-[15px] font-semibold lg:text-[clamp(15px,1vw,18px)]">{value}</dd>
              </div>
            ))}
          </dl>
          <a href={LIVE} target="_blank" rel="noopener noreferrer" className="pill self-start bg-cream pr-2 text-ink">
            Visit the live site <LinkArrow glyph="↗" /><span className="sr-only"> (opens in a new tab)</span>
          </a>
        </section>

        <section className="tile col-span-2 gap-3 bg-cream lg:col-span-4">
          <h2 className="display m-0 text-[24px] leading-none lg:text-[clamp(24px,1.875vw,38px)]">The brief</h2>
          <ul className="m-0 flex list-none flex-col gap-2 p-0">
            {brief.map((item) => (
              <li key={item} className="flex gap-2.5 text-[15px] lg:text-[clamp(15px,1.05vw,19px)]">
                <span aria-hidden="true" className="text-clay">
                  →
                </span>
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-auto mb-0 rounded-2xl bg-mustard/45 p-3.5 text-[14px] leading-snug lg:text-[clamp(14px,0.95vw,17px)]">
            <b>A store for my own product brand.</b> The site is live and public. Checkout runs end to end in PayPal
            Sandbox, and the products are for sale on Etsy.
          </p>
        </section>

        <section className="tile col-span-2 gap-4 bg-sage-2 lg:col-span-8">
          <h2 className="display m-0 text-[24px] leading-none lg:text-[clamp(24px,1.875vw,38px)]">What I built</h2>
          <Checklist items={built} />
        </section>

        <Shot
          src={img("shop-desktop")}
          alt="Shop page: “Every tool, one calm shelf” with category filters and the bundle offer"
          caption="1 · Shop — categories and the bundle up front"
          aspect="aspect-[16/10]"
          sizes="(min-width: 900px) 33vw, 100vw"
          className="col-span-2 bg-peach lg:col-span-4"
        />

        <Shot
          src={img("cart-drawer")}
          alt="Slide-out cart with the ADHD Focus Planner, a “pairs well with” add-on and a Go to checkout button"
          caption="2 · Cart — slides out, suggests an add-on"
          aspect="aspect-[16/10]"
          sizes="(min-width: 900px) 33vw, 100vw"
          className="col-span-2 bg-pink lg:col-span-4"
        />

        <Shot
          src={img("checkout")}
          alt="Checkout step one: “Where should we send your files?” with an option to save downloads to an account"
          caption="3 · Checkout — one step at a time"
          aspect="aspect-[16/10]"
          sizes="(min-width: 900px) 33vw, 100vw"
          className="col-span-2 bg-mustard lg:col-span-4"
        />

        <section className="tile col-span-2 gap-5 bg-ink text-light lg:col-span-12">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1.5">
            <h2 className="display m-0 text-[26px] leading-none lg:text-[clamp(28px,2.4vw,48px)]">
              How I <span className="text-pink-b">tested it</span>
            </h2>
            <p className="m-0 max-w-[30em] text-[14px] text-mist lg:text-[clamp(14px,1vw,18px)]">
              Every site I build is tested before launch. For this one, that meant:
            </p>
          </div>
          <ul className="m-0 grid list-none gap-x-6 gap-y-5 p-0 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-[clamp(20px,2vw,40px)]">
            {tested.map(([title, text], i) => (
              <li key={title} className="border-t border-[#4a3a31] pt-3.5">
                <span className="font-mono text-[12.5px] text-mint">✓ 0{i + 1}</span>
                <b className="display mt-1 block text-[19px] leading-[1.1] lg:text-[clamp(19px,1.35vw,26px)]">{title}</b>
                <p className="mt-1.5 mb-0 text-[14.5px] leading-snug text-mist lg:text-[clamp(14.5px,0.98vw,17.5px)]">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="tile col-span-2 gap-5 bg-peach lg:col-span-12">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1.5">
            <h2 className="display m-0 text-[26px] leading-none lg:text-[clamp(28px,2.4vw,48px)]">
              On a <span className="text-clay">phone</span>
            </h2>
            <p className="m-0 text-[14px] text-ink-2 lg:text-[clamp(14px,1vw,18px)]">
              Scroll inside the phones to see the whole page.
            </p>
          </div>
          {/* Phones: swipe sideways on small screens, four across on desktop */}
          <ul className="-mx-4.5 my-0 flex list-none snap-x snap-mandatory gap-3.5 overflow-x-auto px-4.5 pb-2 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-[clamp(14px,1.5vw,28px)] lg:overflow-visible lg:px-0 lg:pb-0">
            {phones.map((phone) => (
              <li key={phone.src} className="flex w-[68%] shrink-0 snap-center flex-col gap-2.5 sm:w-[42%] lg:w-auto">
                <div className="rounded-[34px] bg-ink p-1.5 shadow-[0_10px_30px_-12px_rgba(43,29,22,0.45)]">
                  <div
                    className="relative aspect-[390/844] overflow-x-hidden overflow-y-auto overscroll-contain rounded-[28px] bg-cream scrollbar-none focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-clay"
                    {...(phone.scroll ? { tabIndex: 0, role: "region", "aria-label": `${phone.caption} (scrollable)` } : {})}
                  >
                    <Image
                      src={img(phone.src)}
                      alt={phone.alt}
                      width={phone.width}
                      height={phone.height}
                      quality={90}
                      sizes="(min-width: 900px) 22vw, (min-width: 640px) 42vw, 68vw"
                      className="block h-auto w-full"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between gap-2 px-1">
                  <span className="text-[14px] font-semibold text-ink-2 lg:text-[clamp(14px,0.95vw,17px)]">{phone.caption}</span>
                  <a href={img(phone.src)} target="_blank" rel="noopener noreferrer" className={fullSizeLink}>
                    Full size <LinkArrow glyph="↗" /><span className="sr-only"> screenshot (opens in a new tab)</span>
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <Shot
          src={img("timer")}
          alt="The 5-Minute Start: a round 5:00 timer with a box for the one thing you’re avoiding"
          caption="The 5-minute timer — a planner page rebuilt as a live timer you can use on screen"
          aspect="aspect-[1440/390]"
          sizes="100vw"
          className="col-span-2 bg-mustard lg:col-span-12"
        />

        <Shot
          src={img("finder")}
          alt="Product finder: a list of struggles such as “I can’t make myself start”, with a matching planner shown beside it"
          caption="The finder — pick what you’re struggling with and see the tool made for it"
          aspect="aspect-[1440/760]"
          sizes="(min-width: 900px) 58vw, 100vw"
          className="col-span-2 bg-sage-2 lg:col-span-7"
        />

        <Shot
          src={img("free-pages-desktop")}
          alt="Free pages: “Three pages for a busy brain” with a button to get the free pages, and the three pages below"
          caption="Free sampler — MailerLite sign-up with a honeypot against spam bots"
          aspect="aspect-[1440/1150]"
          sizes="(min-width: 900px) 42vw, 100vw"
          className="col-span-2 bg-cream lg:col-span-5"
          position="object-left-top"
          stretch
        />
      </Bento>

      <CtaTile label="Need a shop like this?" title="Let’s build yours" className="mt-3" />
    </Page>
  );
}
