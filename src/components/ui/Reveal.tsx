import type { ElementType, ReactNode } from "react";

type RevealProps = {
  as?: ElementType;
  step?: 0 | 1 | 2 | 3 | 4;
  className?: string;
  children: ReactNode;
};

export function Reveal({
  as: Tag = "div",
  step = 0,
  className,
  children,
}: RevealProps) {
  return (
    <Tag
      data-reveal=""
      data-reveal-step={step > 0 ? step : undefined}
      className={className}
    >
      {children}
    </Tag>
  );
}