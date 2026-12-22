import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Bento } from "@/components/Bento";
import { CtaTile } from "@/components/CtaTile";
import { Page } from "@/components/Page";
import { PageHeader } from "@/components/PageHeader";

const LIVE = "https://mybusymindco.com/";
const img = (name: string) => `/projects/mybusymindco/${name}.png`;

export const metadata: Metadata = {
  title: "MyBusyMindCo — case study",
  description:
    "A WooCommerce store for printable planners and budget spreadsheets, designed and built from scratch — with a product finder, a focus timer and an email sign-up.",
};

const facts = [
  ["Role", "Design & development"],
  ["Platform", "WordPress + WooCommerce"],
  ["Theme", "Kadence + my own child theme"],
  ["Layouts", "Elementor, custom HTML/JS widgets"],
  ["Email", "MailerLite"],
  ["Built with", "Claude Code (AI-assisted)"],
];

const brief = [
  "Sell instant digital downloads — printable PDFs and Google Sheets / Excel trackers",
  "A calm, low-stimulus design for people with ADHD",
  "Help visitors find the right tool without browsing the whole shop",
  "Grow an email list with a free sampler",
  "Checkout for US customers only, with a clear route to Etsy for everyone else",
];

const built = [
  ["A full shop", "9 products in 4 categories, a discounted bundle, and downloads straight from the order page and email."],
  ["Product pages", "Image galleries, two colourways, “what’s inside” lists, cross-sells and a sticky add-to-cart bar on phones."],
  ["A product finder", "“What’s your brain doing today?” — pick what you’re struggling with and see the tool made for it."],
  ["A working focus timer", "A page from one of the planners, rebuilt as a live 5-minute timer you can use on screen."],
  ["Email sign-up", "A free 3-page sampler connected to MailerLite, with a hidden honeypot field that catches spam bots."],
];

type ShotProps = {
  src: string;
  alt: string;
  caption: string;
  /** Tailwind aspect ratio for the image frame, e.g. "aspect-[16/10]". */
  aspect: string;
  sizes: string;
  className?: string;
  preload?: boolean;
};

/** A screenshot in a rounded frame, with a caption underneath. */
function Shot({ src, alt, caption, aspect, sizes, className = "", preload }: ShotProps) {
  return (
    <figure className={`tile m-0 gap-2.5 p-2.5 lg:p-[clamp(10px,0.8438vw,16px)] ${className}`}>
      <div className={`relative overflow-hidden rounded-2xl bg-cream ${aspect}`}>
        <Image src={src} alt={alt} fill quality={90} sizes={sizes} preload={preload} className="object-cover object-top" />
      </div>
      <figcaption className="px-2 pb-1 text-[14px] font-semibold text-ink-2 lg:text-[clamp(14px,0.95vw,17px)]">{caption}</figcaption>
    </figure>
  );
}

export default function MyBusyMindCoPage() {
  return (
    <Page>
      <Link href="/work" className="mb-1 inline-block text-[14px] font-semibold text-clay-deep hover:underline">
        ← All work
      </Link>
      <PageHeader
        title="MyBusyMindCo"
        accent="case study"
        intro="An online store for printable planners and budget spreadsheets, made for busy ADHD brains — designed and built from scratch."
      />

      <Bento>
        <Shot
          src={img("home-desktop")}
          alt="MyBusyMindCo home page: “Calm tools for a busy, brilliant mind” next to a fan of planner pages"
          caption="Home page — the planner pages in the hero can be flipped through"
          aspect="aspect-[1440/830]"
          sizes="(min-width: 900px) 66vw, 100vw"
          className="col-span-2 bg-sage-2 lg:col-span-8"
          preload
        />

        <section className="tile col-span-2 gap-4 bg-ink text-light lg:col-span-4">
          <h2 className="label text-pink-b">The project</h2>
          <dl className="m-0 grid gap-0">
            {facts.map(([term, value]) => (
              <div key={term} className="grid grid-cols-[6.5em_minmax(0,1fr)] gap-3 border-t border-[#4a3a31] py-2.5">
                <dt className="text-[13.5px] text-mist">{term}</dt>
                <dd className="m-0 text-[15px] font-semibold lg:text-[clamp(15px,1vw,18px)]">{value}</dd>
              </div>
            ))}
          </dl>
          <a href={LIVE} target="_blank" rel="noopener noreferrer" className="pill mt-auto self-start bg-cream text-ink">
            Visit the live site ↗<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </section>

        <section className="tile col-span-2 gap-3 bg-cream lg:col-span-5">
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
        </section>

        <section className="tile col-span-2 gap-3 bg-sage-2 lg:col-span-7">
          <h2 className="display m-0 text-[24px] leading-none lg:text-[clamp(24px,1.875vw,38px)]">What I built</h2>
          <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
            {built.map(([title, text]) => (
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
        </section>

        <Shot
          src={img("timer")}
          alt="The 5-Minute Start: a round 5:00 timer with a box for the one thing you’re avoiding"
          caption="The 5-minute timer — a planner page you can use on screen"
          aspect="aspect-[1440/390]"
          sizes="100vw"
          className="col-span-2 bg-mustard lg:col-span-12"
        />

        <Shot
          src={img("finder")}
          alt="Product finder: a list of struggles such as “I can’t make myself start”, with a matching planner shown beside it"
          caption="The finder — each answer shows the tool made for it"
          aspect="aspect-[1440/760]"
          sizes="(min-width: 900px) 58vw, 100vw"
          className="col-span-2 bg-peach lg:col-span-7"
        />

        <Shot
          src={img("free-pages-desktop")}
          alt="Free pages: “Three pages for a busy brain” with a button to get the free pages"
          caption="Free sampler — the sign-up that feeds the MailerLite list"
          aspect="aspect-[1440/690]"
          sizes="(min-width: 900px) 42vw, 100vw"
          className="col-span-2 bg-sage-2 lg:col-span-5"
        />

        <Shot
          src={img("shop-desktop")}
          alt="Shop page: “Every tool, one calm shelf” with category filters and the bundle offer"
          caption="Shop — categories with counts, and the bundle up front"
          aspect="aspect-[16/10]"
          sizes="(min-width: 900px) 50vw, 100vw"
          className="col-span-2 bg-cream lg:col-span-6"
        />

        <Shot
          src={img("product-mobile")}
          alt="Product page on a phone, with an image gallery and a sticky add-to-cart bar"
          caption="Product page on a phone"
          aspect="aspect-[4/5]"
          sizes="(min-width: 900px) 25vw, 50vw"
          className="bg-pink lg:col-span-3"
        />

        <Shot
          src={img("home-mobile")}
          alt="Home page on a phone"
          caption="Home on a phone"
          aspect="aspect-[4/5]"
          sizes="(min-width: 900px) 25vw, 50vw"
          className="bg-sage-2 lg:col-span-3"
        />

      </Bento>

      <CtaTile label="Need a shop like this?" title="Let’s build yours" className="mt-3" />
    </Page>
  );
}
