import { skillGroups } from "../data/portfolio";
import Section from "./Section";

const Skills = () => (
  <Section id="skills" title="Skills">
    <p className="-mt-4 mb-8 text-muted md:-mt-8">
      Highlighted skills are the ones I work with most.
    </p>
    <div className="space-y-8 md:space-y-6">
      {skillGroups.map((group) => (
        <div
          key={group.name}
          className="grid gap-x-10 gap-y-3 md:grid-cols-[12rem_1fr]"
        >
          <h3 className="text-xl font-semibold">{group.name}</h3>
          <ul className="flex flex-wrap gap-2.5">
            {group.skills.map(({ name, core }) => (
              <li
                key={name}
                className={`rounded-lg px-3.5 py-1 ${
                  core ? "bg-accent font-semibold text-on-accent" : "bg-raised"
                }`}
              >
                {name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
);

export default Skills;
