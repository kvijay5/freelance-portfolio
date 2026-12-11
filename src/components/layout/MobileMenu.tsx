
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ctaLink, navLinks, siteConfig } from "@/data/site";

type MobileMenuProps = {
  onNavigate: () => void;
};

const items = [
  { label: "Home", href: "/" },
  ...navLinks,
  { label: "Contact", href: ctaLink.href },
];

export function MobileMenu({ onNavigate }: MobileMenuProps) {
  return (
    <div
      id="mobile-menu"
      className="fixed inset-x-0 bottom-0 top-14 z-40 overflow-y-auto bg-paper md:hidden"
    >
      <Container className="flex min-h-full flex-col pb-8">
        <nav aria-label="Mobile">
          <ul>
            {items.map((item, i) => (
              <li key={item.label} className="border-b border-line">
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  className="flex items-baseline justify-between py-5 font-display text-4xl font-bold transition-colors hover:text-accent-deep"
                >
                  {item.label}
                  <span className="font-mono text-xs font-normal text-muted">
                    0{i + 1}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="mt-auto pt-10 font-mono text-xs text-muted">
          {siteConfig.role}
        </p>
      </Container>
    </div>
  );
}
