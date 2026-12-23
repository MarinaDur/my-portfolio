import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { Bento } from "@/components/Bento";
import { CtaTile } from "@/components/CtaTile";
import { Page } from "@/components/Page";
import { PageHeader } from "@/components/PageHeader";
import { ProjectCard } from "@/components/ProjectCard";
import { Bug } from "@/components/bug-hunt/Bug";

export const metadata: Metadata = {
  title: "Work",
  alternates: { canonical: "/work" },
  description:
    "Real projects you can click and try — an online store, web apps, automations and an automated test suite.",
};

// From my day job. The company isn't named and its systems can't be shown, so these are described, not linked.
const atWork = [
  {
    title: "AI support agent",
    text: "A live chat agent that answers from 100+ help articles, then opens a ticket with the transcript and routes it to the right team.",
  },
  {
    title: "Business integrations",
    text: "n8n workflows linking the store, CRM, help desk and Jira — eligibility checks, lead creation and affiliate onboarding.",
  },
  {
    title: "900+ automated tests",
    text: "Two Playwright + TypeScript frameworks for the web store and backend APIs, run from a Dockerised Express API in GitHub Actions.",
  },
  {
    title: "Internal tools",
    text: "A Jira dashboard (Chart.js + n8n) and bulk subscription and device update tools with a dry-run mode.",
  },
];

// The lead project comes first, then the "At work" tile, then the rest of the featured projects.
const [lead, ...featured] = projects.filter((p) => p.featured);
const earlier = projects.filter((p) => !p.featured);

export default function WorkPage() {
  return (
    <Page>
      <PageHeader
        title="Selected"
        accent="work"
        intro="Real projects you can click and try — an online store, web apps, automations and an automated test suite."
      >
        <Bug id={4} size={26} className="relative" />
      </PageHeader>

      <Bento>
        <ProjectCard project={lead} />

        <section className="tile col-span-2 gap-4 bg-ink text-light lg:col-span-6 lg:p-[clamp(20px,1.875vw,36px)]">
          <div>
            <h2 className="display m-0 text-[26px] leading-none lg:text-[clamp(26px,2.25vw,44px)]">
              At <span className="text-pink-b">work</span>
            </h2>
            <p className="mt-1.5 mb-0 text-[13.5px] text-mist">
              What I build day to day. The company stays unnamed, so there’s nothing to click — just the work.
            </p>
          </div>
          <ul className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
            {atWork.map((item) => (
              <li key={item.title} className="border-t border-[#4a3a31] pt-3">
                <b className="display block text-[18px] leading-[1.1] lg:text-[clamp(18px,1.25vw,24px)]">{item.title}</b>
                <p className="mt-1 mb-0 text-[14px] leading-snug text-mist lg:text-[clamp(14px,0.95vw,17px)]">{item.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {featured.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}

        <h2 className="label col-span-2 mt-4 lg:col-span-12">Earlier builds</h2>

        {earlier.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </Bento>

      <CtaTile title="Like what you see? Let’s build yours." className="mt-3" />
    </Page>
  );
}
