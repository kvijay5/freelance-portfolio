
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { ctaLink, navLinks, siteConfig } from "@/data/site";

const linkClass =
  "label-caps transition-colors hover:text-accent-deep";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => {
      if (mq.matches) setOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onChange);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onChange);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-paper">
      <Container>
        <div className="flex h-14 items-center justify-between border-b border-line">
          <div>
            <nav
              aria-label="Primary"
              className="hidden items-center gap-8 md:flex"
            >
              <Link href="/" className={`${linkClass} font-medium`}>
                {siteConfig.name}
              </Link>

              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={linkClass}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <button
              type="button"
              className="label-caps -my-4 cursor-pointer py-4 pr-4 md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>

          <div>
            <Link
              href={ctaLink.href}
              className={`${linkClass} hidden md:inline-flex md:items-center md:gap-2`}
            >
              {ctaLink.label}
              <span aria-hidden className="font-mono">
                ↗
              </span>
            </Link>

            <div className="flex items-center gap-5 md:hidden">
              <Link href="/#work" className={linkClass}>
                Work
              </Link>
              <Link href="/#contact" className={linkClass}>
                Contact
              </Link>
            </div>
          </div>
        </div>
      </Container>

      {open && <MobileMenu onNavigate={() => setOpen(false)} />}
    </header>
  );
}
