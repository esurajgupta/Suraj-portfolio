import { FaGraduationCap } from "react-icons/fa6";
import { education } from "../data/portfolio";
import Section from "./Section";

const Education = () => (
  <Section id="education" title="Education">
    <ul className="grid gap-5 md:grid-cols-2">
      {education.map((degree) => (
        <li key={degree.title} className="panel lift flex gap-5 p-6 md:p-8">
          <span className="icon-circle">
            <FaGraduationCap aria-hidden />
          </span>
          <div>
            <h3 className="text-xl leading-snug font-bold">{degree.title}</h3>
            <p className="mt-1">{degree.years}</p>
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
