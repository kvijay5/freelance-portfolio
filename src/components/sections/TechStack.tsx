
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { sectionIds } from "@/data/site";

const groups = [
  {
    number: "01",
    title: "Frontend",
    tools: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
  },
  {
    number: "02",
    title: "Backend",
    tools: ["Node.js", "NestJS", "Express", "REST APIs"],
  },
  {
    number: "03",
    title: "Databases & Infrastructure",
    tools: ["PostgreSQL", "Redis", "Prisma", "Docker"],
  },
  {
    number: "04",
    title: "Programming & Tools",
    tools: ["Java", "C++", "Python", "Git", "GitHub"],
  },
];

export function TechStack() {
  return (
    <section
      id={sectionIds.stack}
      className="scroll-mt-20 border-t border-line py-20 md:py-28"
    >
      <Container>
        <Reveal>
          <p className="label-caps text-muted">03 / TECHNOLOGIES</p>
          <h2 className="mt-6 max-w-3xl font-display text-4xl leading-tight md:text-6xl">
            The tools behind the work.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted">
            Technologies I use to build interfaces, develop backend
            systems and turn ideas into working applications.
          </p>
        </Reveal>

        <div className="mt-14 grid border-l border-t border-line sm:grid-cols-2">
          {groups.map((group) => (
            <Reveal
              key={group.number}
              className="border-b border-r border-line p-7 md:p-9"
            >
              <p className="font-mono text-xs text-accent-deep">
                {group.number}
              </p>
              <h3 className="mt-6 font-display text-2xl">
                {group.title}
              </h3>
              <ul className="mt-6 flex flex-wrap gap-2">
                {group.tools.map((tool) => (
                  <li
                    key={tool}
                    className="border border-line px-3 py-2 text-xs text-muted"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
