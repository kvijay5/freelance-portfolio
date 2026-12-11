import type { ReactNode } from "react";
import Link from "next/link";

type ArrowLinkProps = {
  href: string;
  children: ReactNode;
  external?: boolean;
  className?: string;
};

export function ArrowLink({
  href,
  children,
  external = false,
  className = "",
}: ArrowLinkProps) {
  const inner = (
    <>
      <span className="link-quiet">{children}</span>
      <span
        aria-hidden
        className="inline-block font-mono transition-transform duration-200 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-focus-visible:-translate-y-0.5 group-focus-visible:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none"
      >
        ↗
      </span>
    </>
  );

  const classes = `group inline-flex items-baseline gap-2 ${className}`;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
}