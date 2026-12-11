
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { sectionIds, siteConfig } from "@/data/site";

export function Contact() {
  return (
    <section
      id={sectionIds.contact}
      className="scroll-mt-20 border-t border-line py-24 md:py-36"
    >
      <Container>
        <Reveal>
          <p className="label-caps text-muted">05 / GET IN TOUCH</p>

          <h2 className="mt-8 max-w-4xl font-display text-5xl leading-[1.05] md:text-8xl">
            Have an idea?
            <br />
            Let&apos;s make it real.
          </h2>

          <p className="mt-8 max-w-xl text-base leading-8 text-muted">
          Have a project in mind or looking for someone to help build
          your next digital product? I&apos;d love to hear about it.
          </p>

          <Link
            href={`mailto:${siteConfig.email}`}
            className="mt-10 inline-flex items-center gap-4 bg-ink px-7 py-5 text-sm text-paper transition-colors hover:bg-accent-deep"
          >
            Start a conversation
            <span aria-hidden="true">↗</span>
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
