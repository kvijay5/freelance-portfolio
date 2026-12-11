
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { sectionIds } from "@/data/site";

const steps = [
  {
    number: "01",
    title: "Understand",
    description:
      "I start by understanding the problem, the people using the product and what the project needs to achieve.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "I break the idea into clear requirements, map out the structure and choose an appropriate technology stack.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "I develop the interface and application logic, keeping usability, maintainability and performance in mind.",
  },
  {
    number: "04",
    title: "Test",
    description:
      "I check important user flows, handle edge cases and fix issues before considering the work ready.",
  },
  {
    number: "05",
    title: "Refine",
    description:
      "I improve the details through feedback, testing and iteration.",
  },
  {
    number: "06",
    title: "Deliver",
    description:
      "I prepare the application for deployment and make sure the handover is clear.",
  },
];

export function Approach() {
  return (
    <section
      id={sectionIds.approach}
      className="scroll-mt-20 border-t border-line py-20 md:py-28"
    >
      <Container>
        <Reveal>
          <p className="label-caps text-muted">04 / MY APPROACH</p>
          <h2 className="mt-6 max-w-3xl font-display text-4xl leading-tight md:text-6xl">
            Thoughtful work, from first idea to final delivery.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted">
            A clear, practical process helps keep projects focused,
            collaborative and moving forward.
          </p>
        </Reveal>

        <div className="mt-16 grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step) => (
            <Reveal
              key={step.number}
              className="min-h-52 border-b border-r border-line p-7 md:p-8"
            >
              <p className="font-mono text-xs text-accent-deep">
                {step.number} / 06
              </p>
              <h3 className="mt-8 font-display text-2xl">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted">
                {step.description}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
