import { ArrowLink } from "@/components/ui/ArrowLink";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { sectionIds } from "@/data/site";
import { services, servicesCopy } from "@/data/services";

const HEADING_ID = "services-heading";

export function Services() {
  return (
    <Section id={sectionIds.services} headingId={HEADING_ID}>
      <SectionHeader
        headingId={HEADING_ID}
        label={servicesCopy.label}
        title={servicesCopy.title}
        intro={servicesCopy.intro}
      />

      <ol role="list" className="mt-16 md:mt-24">
        {services.map((service, index) => (
          <Reveal
            as="li"
            key={service.title}
            className="grid gap-x-8 gap-y-4 border-t border-line py-8 md:py-10 lg:grid-cols-12"
          >
            <span
              aria-hidden
              className="font-display text-6xl leading-none font-normal text-accent lining-nums md:text-7xl lg:col-span-2 lg:text-8xl"
            >
              {String(index + 1).padStart(2, "0")}
            </span>

            <h3 className="font-display text-3xl leading-tight font-bold text-balance md:text-4xl lg:col-span-5">
              {service.title}
            </h3>

            <div className="lg:col-span-5">
              <p className="max-w-xl text-base leading-relaxed md:text-lg">
                {service.description}
              </p>

              <ul
                role="list"
                aria-label={`${service.title}: technologies`}
                className="mt-5 flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs tracking-wide text-muted uppercase"
              >
                {service.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ol>

      <Reveal className="flex flex-col gap-3 border-t border-line pt-8 sm:flex-row sm:items-baseline sm:justify-between">
        <p className="max-w-md text-base text-muted">
          {servicesCopy.closing}
        </p>

        <ArrowLink
          href={`/#${sectionIds.contact}`}
          className="text-base text-accent-deep"
        >
          {servicesCopy.closingLink}
        </ArrowLink>
      </Reveal>
    </Section>
  );
}