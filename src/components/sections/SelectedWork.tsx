
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { sectionIds } from "@/data/site";

const HEADING_ID = "work-heading";

const features = [
  "Multi-tenant architecture and tenant isolation",
  "Role-based access control (RBAC)",
  "Workflow creation, activation and versioning",
  "Approval requests and change-request handling",
  "Audit logging with sensitive-data redaction",
];

const technologies = [
  "Next.js",
  "NestJS",
  "TypeScript",
  "PostgreSQL",
  "Redis",
  "JWT",
];

export function SelectedWork() {
  return (
    <Section id={sectionIds.work} headingId={HEADING_ID}>
      <SectionHeader
        headingId={HEADING_ID}
        label="02 / SELECTED WORK"
        title="A closer look at what I build."
        intro="A selection of projects where I bring together thoughtful interfaces, practical engineering and real-world problem solving."
      />

      <Reveal className="mt-16 border border-line md:mt-24">
        <div className="grid md:grid-cols-12">
          <div className="flex min-h-[300px] flex-col justify-between bg-ink p-8 text-paper md:col-span-5 md:p-10">
            <div>
              <p className="label-caps text-accent">
                FEATURED PROJECT / 01
              </p>
              <h3 className="mt-10 font-display text-5xl leading-tight md:text-6xl">
                FlowGate
              </h3>
              <p className="mt-5 max-w-sm text-sm leading-7 text-paper/70">
                A multi-tenant approval workflow platform designed to help
                teams manage requests, permissions and approval processes
                in one place.
              </p>
            </div>

            <p className="mt-12 font-mono text-[10px] uppercase tracking-widest text-paper/50">
              FULL-STACK WEB APPLICATION
            </p>
          </div>

          <div className="p-8 md:col-span-7 md:p-10">
            <p className="label-caps text-muted">
              THE PROJECT
            </p>

            <h4 className="mt-5 font-display text-3xl leading-snug">
              Making complex approval processes easier to manage.
            </h4>

            <p className="mt-5 text-sm leading-7 text-muted">
              FlowGate brings structured workflows, role-based permissions
              and tenant isolation together in a single application.
              It includes separate organization environments and an
              approval engine built around real workflow states.
            </p>

            <div className="mt-10">
              <p className="label-caps text-muted">
                KEY FEATURES
              </p>

              <ul className="mt-5 space-y-3">
                {features.map((feature) => (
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
                {technologies.map((technology) => (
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
    href="https://flowgate-web.vercel.app"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-2 bg-ink px-5 py-3 text-xs uppercase tracking-wider text-paper transition-colors hover:bg-accent-deep"
  >
    Live Demo <span aria-hidden="true">↗</span>
  </a>

  <a
    href="https://github.com/kvijay5/FlowGate"
    target="_blank"
    rel="noopener noreferrer"
    className="link-underline text-xs uppercase tracking-wider"
  >
    Source Code <span aria-hidden="true">↗</span>
  </a>
</div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
