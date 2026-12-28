import { skillGroups } from "../data/portfolio";
import Section from "./Section";

const Skills = () => (
  <Section
    id="skills"
    title="Skills"
    intro="Highlighted skills are the ones I work with most."
  >
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {skillGroups.map((group) => (
        <div key={group.name} className="panel lift p-6">
          <h3 className="text-xl font-bold">{group.name}</h3>
          <ul className="mt-4 flex flex-wrap gap-2.5">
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
