import type { ReactNode } from "react";
import Beams from "./Beams";

interface SectionProps {
  id: string;
  title: string;
  intro?: string;
  beams?: boolean;
  children: ReactNode;
}

const Section = ({ id, title, intro, beams, children }: SectionProps) => (
  <section
    id={id}
    aria-labelledby={`${id}-title`}
    className="relative isolate border-t border-line py-12 md:py-14"
  >
    {beams && <Beams />}
    <div className="shell">
      <div className="mb-7 grid items-baseline gap-x-10 gap-y-3 md:mb-9 lg:grid-cols-[1fr_1.4fr]">
        <h2
          id={`${id}-title`}
          className="text-3xl leading-tight font-bold tracking-tight md:text-[2.5rem]"
        >
          {title}
        </h2>
        {intro && <p className="max-w-[38rem] text-muted">{intro}</p>}
      </div>
      {children}
    </div>
  </section>
);

export default Section;
