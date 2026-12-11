
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ctaLink, navLinks, siteConfig } from "@/data/site";

function SocialIcon({ label }: { label: string }) {
  const common = {
    width: 23,
    height: 23,
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": true as const,
  };

  switch (label.toLowerCase()) {
    case "github":
      return (
        <svg {...common}>
          <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.05c-3.1.67-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.75 1.9 3.17 1.9.38-.59.7-.98 1.02-1.2-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.43 3.05-1.14 3.05-1.14.61 1.54.23 2.68.11 2.96.72.78 1.15 1.77 1.15 2.99 0 4.29-2.61 5.23-5.1 5.51.4.34.76 1 .76 2.03V22c0 .29.2.63.77.52A11.1 11.1 0 0 0 12 .9Z" />
        </svg>
      );

    case "linkedin":
      return (
        <svg {...common}>
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14ZM8.34 17.5V9.2H5.58v8.3h2.76ZM6.96 8.06a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2ZM18.42 17.5v-4.55c0-2.44-1.3-3.58-3.03-3.58-1.4 0-2.03.77-2.38 1.3V9.2h-2.76v8.3h2.76v-4.11c0-1.08.2-2.13 1.55-2.13 1.33 0 1.35 1.24 1.35 2.2v4.04h2.51Z" />
        </svg>
      );

    case "x":
      return (
        <svg {...common}>
          <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.42L5.56 22H2.4l7.25-8.29L1.8 2h6.4l4.42 6.94L18.9 2Zm-1.1 18h1.73L7.27 3.9H5.42L17.8 20Z" />
        </svg>
      );

    default:
      return null;
  }
}

export function SiteFooter() {
  return (
    <footer className="mt-32 pb-8">
      <Container>
        <div className="grid gap-10 border-t border-line pt-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-3xl font-bold md:text-4xl">
              {siteConfig.name}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
              {siteConfig.role}. Business websites, custom web applications
              and backend development &amp; APIs.
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <p className="label-caps text-muted">Index</p>
            <ul className="mt-4 space-y-2 text-sm">
              {[...navLinks, ctaLink].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-accent-deep"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="label-caps text-muted">Find me elsewhere</p>

            <div className="mt-5 flex items-center gap-5">
              {siteConfig.socials.map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="text-ink transition-all duration-200 hover:-translate-y-1 hover:text-accent-deep"
                >
                  <SocialIcon label={social.label} />
                </a>
              ))}

              <a
                href={`mailto:${siteConfig.email}`}
                aria-label="Send me an email"
                title="Email"
                className="text-ink transition-all duration-200 hover:-translate-y-1 hover:text-accent-deep"
              >
                <svg
                  width="23"
                  height="23"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-4 font-mono text-xs text-muted sm:flex-row sm:justify-between">
          <span>© 2026 {siteConfig.name}</span>
          <span>Built with Next.js, TypeScript &amp; Tailwind CSS</span>
        </div>
      </Container>
    </footer>
  );
}

