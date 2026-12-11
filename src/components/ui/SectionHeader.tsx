
import { Reveal } from "@/components/ui/Reveal";

type SectionHeaderProps = {
  label: string;
  title: string;
  intro?: string;
  headingId: string;
};

export function SectionHeader({
  label,
  title,
  intro,
  headingId,
}: SectionHeaderProps) {
  return (
    <Reveal>
      <div className="mb-12 max-w-2xl md:mb-16">
        <p className="label-caps mb-5 text-muted">{label}</p>

        <h2
          id={headingId}
          className="font-display text-4xl leading-tight tracking-tight md:text-6xl"
        >
          {title}
        </h2>

        {intro && (
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            {intro}
          </p>
        )}
      </div>
    </Reveal>
  );
}
