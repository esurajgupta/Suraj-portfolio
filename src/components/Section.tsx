import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

const Section = ({ id, title, children }: SectionProps) => (
  <section id={id} aria-labelledby={`${id}-title`} className="py-12 md:py-16">
    <div className="shell">
      <h2
        id={`${id}-title`}
        className="wide mb-8 text-3xl leading-tight font-bold md:mb-12 md:text-4xl"
      >
        {title}
      </h2>
      {children}
    </div>
  </section>
);

export default Section;
