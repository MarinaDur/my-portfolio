import type { Metadata } from "next";
import { site } from "@/data/site";
import { Arrow } from "@/components/Arrow";
import { Bento } from "@/components/Bento";
import { Page } from "@/components/Page";
import { PageHeader } from "@/components/PageHeader";
import { Recommendation } from "@/components/Recommendation";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  alternates: { canonical: "/contact" },
  description: "Have a project? Tell me a little about it — I reply within 24 hours with questions and a clear next step.",
};

export default function ContactPage() {
  return (
    <Page>
      <PageHeader title="Let’s" accent="talk" />

      <Bento>
        <section className="tile col-span-2 gap-3 bg-ink p-5.5 text-light lg:col-span-7 lg:col-start-1 lg:row-span-2 lg:p-[clamp(28px,2.438vw,48px)]">
          <h2 className="display m-0 text-[34px] leading-[0.98] lg:text-[clamp(40px,3.562vw,72px)]">
            Have a project? <span className="text-pink-b">Let’s make it work.</span>
          </h2>
          <p className="m-0 text-mist">Tell me a little about it — I’ll reply within 24 hours with questions and a clear next step.</p>
          <ContactForm />
        </section>

        <a
          href={site.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="tile justify-between gap-3.5 bg-sage-2 lg:col-span-3 lg:col-start-8 lg:min-h-[clamp(140px,10.31vw,200px)]"
        >
          <Arrow glyph="↗" />
          <b className="display text-[20px] lg:text-[clamp(20px,1.688vw,32px)]">LinkedIn</b>
        </a>
        <a
          href={site.github}
          target="_blank"
          rel="noopener noreferrer"
          className="tile justify-between gap-3.5 bg-mustard lg:col-span-2 lg:col-start-11 lg:min-h-[clamp(140px,10.31vw,200px)]"
        >
          <Arrow glyph="↗" />
          <b className="display text-[20px] lg:text-[clamp(20px,1.688vw,32px)]">GitHub</b>
        </a>

        <Recommendation short className="col-span-2 bg-cream lg:col-span-5 lg:col-start-8" />
      </Bento>
    </Page>
  );
}
