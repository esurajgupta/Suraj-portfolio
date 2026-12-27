import { education } from "../data/portfolio";
import Section from "./Section";

const Education = () => (
  <Section id="education" title="Education">
    <ul className="space-y-6">
      {education.map((degree) => (
        <li
          key={degree.title}
          className="grid gap-x-10 md:grid-cols-[12rem_1fr]"
        >
          <p className="text-muted">{degree.years}</p>
          <div>
            <h3 className="text-xl font-semibold">{degree.title}</h3>
            <p className="text-muted">
              {degree.school}, {degree.grade}
            </p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
);

export default Education;
