import type { Metadata } from "next";
import Image from "next/image";
import { Bento } from "@/components/Bento";
import { CtaTile } from "@/components/CtaTile";
import { Page } from "@/components/Page";
import { PageHeader } from "@/components/PageHeader";
import { Recommendation } from "@/components/Recommendation";
import { Bug } from "@/components/bug-hunt/Bug";

export const metadata: Metadata = {
  title: "About",
  alternates: { canonical: "/about" },
  description:
    "From testing a live online store to building websites, business automations and AI integrations — a web developer and ISTQB-certified QA engineer who thinks like a tester while building.",
};

const path = [
  { year: "2023", title: "QA engineer", text: "Sole QA for a live WooCommerce store: checkout, payments, subscriptions, 3 currencies · ISTQB certified" },
  { year: "2025", title: "QA automation", text: "Built two Playwright frameworks from scratch — 900+ web and API tests, full regression in hours, not days" },
  { year: "2025", title: "Automation & AI", text: "n8n integrations across shop, CRM and help desk, and a live AI support agent" },
  { year: "Now", title: "Web developer", text: "WordPress, WooCommerce and React sites and automations — built and tested" },
];

const stats = [
  { value: "900+", label: "automated tests written" },
  { value: "100+", label: "help articles behind the AI agent" },
  { value: "6", label: "business systems connected" },
];

// From real work at my job (company not named on purpose).
const automation = [
  {
    title: "A live AI support agent",
    text: "A live chat agent with a 100+ article knowledge base and prompt instructions. It handles recurring questions, then opens a help-desk ticket with the chat transcript and routes it to the right team.",
  },
  {
    title: "Workflows that run themselves",
    text: "n8n workflows across the store, CRM, help desk, surveys and Jira — eligibility checks, lead creation, affiliate onboarding and coupon codes, using APIs, webhooks and JavaScript.",
  },
  {
    title: "Watched, not just built",
    text: "I monitor every workflow, investigate failed runs and recover data that didn’t make it across — so nothing silently breaks.",
  },
  {
    title: "AI that’s checked",
    text: "Automated tests compare AI-generated answers against the source data to catch mistakes. And I use Claude Code to build, review and debug.",
  },
];

// From real work on a live store (company not named on purpose).
const caught = [
  {
    title: "Subscriptions quietly stopped renewing",
    text: "Traced it to missing PayPal reference IDs in the orders and got recurring billing working again.",
  },
  {
    title: "Real payments routed through a dev site",
    text: "Caught live Stripe transactions coming from a development URL while auditing payment logs.",
  },
  {
    title: "A full domain move, payments intact",
    text: "Led QA for a major migration to new domains — payments and subscriptions stayed stable.",
  },
];

export default function AboutPage() {
  return (
    <Page>
      <PageHeader title="A bit about" accent="me" />

      <Bento>
        <section className="tile col-span-2 gap-4 bg-cream lg:col-span-7 lg:row-span-2 lg:gap-[clamp(16px,1.5vw,28px)] lg:p-[clamp(26px,2.25vw,46px)]">
          <div className="flex items-center gap-3">
            <Image
              src="/marina-headshot.jpg"
              alt="Marina Durmishov"
              width={110}
              height={110}
              className="size-16 shrink-0 rounded-full bg-tan object-cover lg:size-[clamp(72px,5.625vw,110px)]"
            />
            <p className="label">Marina · web developer, automation &amp; QA engineer</p>
          </div>
          <h2 className="display m-0 text-[28px] leading-none lg:text-[clamp(36px,3.375vw,68px)]">
            From testing software <span className="text-clay">to building it.</span>
          </h2>
          <div className="flex max-w-[34em] flex-col gap-3 lg:text-[clamp(17px,1.2vw,22px)]">
            <p className="m-0">
              For nearly four years I’ve worked inside a live online store. I started as the person who finds what breaks —
              checkout, payments, subscriptions.
            </p>
            <p className="m-0">
              Now I also build what fixes it: websites, workflows that connect the shop, CRM and help desk so the busywork
              runs itself, and an AI agent that answers customers and sends tickets to the right team.
            </p>
          </div>
          <ul className="mt-auto grid list-none grid-cols-3 gap-3 border-t-[1.5px] border-line p-0 pt-4">
            {stats.map((stat) => (
              <li key={stat.label}>
                <b className="display block text-[30px] leading-none text-clay lg:text-[clamp(32px,2.6vw,52px)]">{stat.value}</b>
                <span className="mt-1 block text-[13px] leading-tight font-semibold text-ink-2 lg:text-[clamp(13px,0.9vw,16px)]">
                  {stat.label}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="tile col-span-2 gap-0.5 bg-ink text-light lg:col-span-5 lg:row-span-2">
          <h2 className="label mb-2">My path</h2>
          <ol className="m-0 list-none p-0">
            {path.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[32px_minmax(0,1fr)] gap-3 border-t border-[#4a3a31] py-2.5">
                <i className="flex size-8 items-center justify-center rounded-full bg-pink-b text-sm font-extrabold text-ink not-italic">
                  {i + 1}
                </i>
                <div>
                  <span className="block text-xs font-semibold text-pink-b">{step.year}</span>
                  <b className="display block text-[17px] lg:text-[clamp(17px,1.219vw,22px)]">{step.title}</b>
                  <small className="text-[13.5px] text-mist">{step.text}</small>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="tile col-span-2 gap-4 bg-sage-2 lg:col-span-12">
          <h2 className="label">Real bugs I’ve caught in a live store</h2>
          <ul className="grid gap-4 lg:grid-cols-3 lg:gap-[clamp(16px,1.875vw,36px)]">
            {caught.map((bug) => (
              <li key={bug.title} className="flex gap-3">
                <span aria-hidden="true" className="flex size-7 shrink-0 items-center justify-center rounded-full bg-leaf text-sm font-extrabold text-white">
                  ✓
                </span>
                <div>
                  <b className="display block text-[19px] leading-[1.1] lg:text-[clamp(19px,1.4vw,26px)]">{bug.title}</b>
                  <p className="mt-1 mb-0 text-[15px] text-ink-2 lg:text-[clamp(15px,1vw,18px)]">{bug.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="tile col-span-2 gap-5 bg-ink text-light lg:col-span-12">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1.5">
            <h2 className="display m-0 text-[26px] leading-none lg:text-[clamp(28px,2.4vw,48px)]">
              Automation <span className="text-pink-b">&amp; AI</span>
            </h2>
            <p className="m-0 max-w-[32em] text-[14px] text-mist lg:text-[clamp(14px,1vw,18px)]">
              I turn business needs into requirements, compare the tools for cost and upkeep, then build it and keep it
              running.
            </p>
          </div>
          <ul className="m-0 grid list-none gap-x-6 gap-y-5 p-0 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-[clamp(20px,2vw,40px)]">
            {automation.map((item, i) => (
              <li key={item.title} className="border-t border-[#4a3a31] pt-3.5">
                <span className="font-mono text-[12.5px] text-peach">0{i + 1}</span>
                <b className="display mt-1 block text-[19px] leading-[1.1] lg:text-[clamp(19px,1.35vw,26px)]">{item.title}</b>
                <p className="mt-1.5 mb-0 text-[14.5px] leading-snug text-mist lg:text-[clamp(14.5px,0.98vw,17.5px)]">{item.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <Recommendation className="col-span-2 bg-peach lg:col-span-12" />

        <section className="tile col-span-2 justify-between gap-2.5 bg-mustard lg:col-span-5">
          <h2 className="label">What makes me different</h2>
          <b className="display text-[20px] leading-[1.1] lg:text-[clamp(20px,1.688vw,32px)]">
            I think like a tester while I build.
          </b>
        </section>

        <section className="tile col-span-2 flex-row items-center gap-3 bg-pink lg:col-span-4 lg:gap-4">
          <svg
            width="44"
            height="44"
            viewBox="0 0 64 64"
            fill="none"
            stroke="#2B1D16"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="shrink-0"
          >
            <path d="M18 56c-4-6-4-16 2-24l-2-14 9 7c3-1 7-1 10 0l9-7-2 14c6 8 6 18 2 24z" />
            <path d="M26 34h.1M38 34h.1" />
            <path d="M30 40l2 2 2-2" />
            <path d="M46 52c6 0 10-4 9-10" />
          </svg>
          <p className="m-0 flex-1 text-[15px] leading-[1.3] font-semibold lg:text-[clamp(15px,1.078vw,19px)]">
            Off duty: books, dance &amp; a cat with opinions.
          </p>
          {/* In the row (not floating) so it never covers the text */}
          <Bug id={5} className="relative -my-2 -mr-2 shrink-0 self-start" />
        </section>

        <CtaTile title="Let’s work together" className="col-span-2 lg:col-span-3" />
      </Bento>
    </Page>
  );
}
