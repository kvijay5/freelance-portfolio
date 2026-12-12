
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { projects } from "@/data/projects";
import { sectionIds } from "@/data/site";

const HEADING_ID = "work-heading";

export function SelectedWork() {
  return (
    <Section id={sectionIds.work} headingId={HEADING_ID}>
      <SectionHeader
        headingId={HEADING_ID}
        label="02 / SELECTED WORK"
        title="A closer look at what I build."
        intro="A selection of projects where I bring together thoughtful interfaces, practical engineering and real-world problem solving."
      />

      {projects.map((project, index) => (
        <Reveal
          key={project.id}
          className={`border border-line ${
            index === 0 ? "mt-16 md:mt-24" : "mt-10 md:mt-16"
          }`}
        >
          <div className="grid md:grid-cols-12">
            <div className="flex min-h-[300px] flex-col justify-between bg-ink p-8 text-paper md:col-span-5 md:p-10">
              <div>
                <p className="label-caps text-accent">
                  FEATURED PROJECT / {project.number}
                </p>
                <h3 className="mt-10 font-display text-5xl leading-tight md:text-6xl">
                  {project.name}
                </h3>
                <p className="mt-5 max-w-sm text-sm leading-7 text-paper/70">
                  {project.summary}
                </p>
              </div>

              <p className="mt-12 font-mono text-[10px] uppercase tracking-widest text-paper/50">
                {project.type}
              </p>
            </div>

            <div className="p-8 md:col-span-7 md:p-10">
              <p className="label-caps text-muted">
                THE PROJECT
              </p>

              <h4 className="mt-5 font-display text-3xl leading-snug">
                {project.heading}
              </h4>

              <p className="mt-5 text-sm leading-7 text-muted">
                {project.description}
              </p>

              <div className="mt-10">
                <p className="label-caps text-muted">
                  KEY FEATURES
                </p>

                <ul className="mt-5 space-y-3">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex gap-3 text-sm leading-6"
                    >
                      <span className="text-accent-deep" aria-hidden="true">
                        ↗
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 border-t border-line pt-7">
                <p className="label-caps text-muted">
                  TECHNOLOGIES
                </p>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <li
                      key={technology}
                      className="border border-line px-3 py-2 font-mono text-[10px] uppercase tracking-wide"
                    >
                      {technology}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-line pt-7">
                <a
                  href={project.primaryLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-ink px-5 py-3 text-xs uppercase tracking-wider text-paper transition-colors hover:bg-accent-deep"
                >
                  {project.primaryLink.label} <span aria-hidden="true">↗</span>
                </a>

                {project.secondaryLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline text-xs uppercase tracking-wider"
                  >
                    {link.label} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      ))}
    </Section>
  );
}
