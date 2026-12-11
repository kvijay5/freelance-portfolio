
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { HeroIllustration } from "@/components/hero/HeroIllustration";

export default function Hero() {
  return (
    <Container>
      <section className="grid gap-12 border-b border-line py-16 md:grid-cols-12 md:gap-8 md:py-24">
        <div className="md:col-span-8">
          <p className="label-caps mb-8 text-muted">
            INDEPENDENT DEVELOPER / BUILDING DIGITAL PRODUCTS
          </p>

          <h1 className="max-w-5xl font-display text-[clamp(3.8rem,9vw,8.5rem)] font-bold leading-[0.92] tracking-[-0.055em]">
            From lines of code to things that matter.
          </h1>

          <div className="mt-12 grid gap-8 md:grid-cols-8">
            <p className="font-mono text-xs uppercase tracking-wider text-accent-deep md:col-span-2">
              A LITTLE ABOUT ME
            </p>

            <div className="space-y-5 text-base leading-[1.8] text-muted md:col-span-6 md:text-lg">
              <p>
                I never imagined that an interest in coding would become
                something I genuinely love doing.
              </p>

              <p>
                It started with curiosity: seeing lines of code on a screen
                and wondering how they could turn into something real. The
                more I explored, the more I enjoyed taking an idea, figuring
                out how it could work, and bringing it to life.
              </p>

              <p>
                Today, I enjoy building things that solve real problems.
                From websites and web applications to backend systems, I
                enjoy exploring how technology, thoughtful design and
                practical thinking can come together to create something useful.
              </p>

              <p>
                For me, development is more than writing code. It is about
                understanding an idea, finding a way to make it work, and
                building something people can actually use.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-3 bg-ink px-6 py-4 text-xs font-medium uppercase tracking-wider text-paper transition-colors hover:bg-accent-deep"
            >
              Let&apos;s work together
              <span aria-hidden>↗</span>
            </Link>

            <Link
              href="/#work"
              className="link-underline text-sm transition-colors hover:text-accent-deep"
            >
              Explore my work
            </Link>
          </div>
        </div>

        <div className="md:col-span-4 md:pt-20">
          <HeroIllustration />

          <p className="mt-3 text-right font-mono text-[10px] uppercase tracking-widest text-muted">
            Curious by nature. Building by choice.
          </p>
        </div>
      </section>
    </Container>
  );
}
