
import type { ReactNode } from "react";

import { Container } from "@/components/ui/Container";

type SectionProps = {
  id: string;
  headingId: string;
  children: ReactNode;
  className?: string;
};

export function Section({
  id,
  headingId,
  children,
  className = "",
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`pt-24 md:pt-32 ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}
