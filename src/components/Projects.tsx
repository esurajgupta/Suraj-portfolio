import { projects } from "../data/portfolio";
import { clearHash, useHash } from "../hooks/useHash";
import CaseStudyDialog from "./CaseStudyDialog";
import PhoneFrame from "./PhoneFrame";
import ProjectLinks from "./ProjectLinks";
import Section from "./Section";
import Tags from "./Tags";
import TodoNotes from "./TodoNotes";

// Case studies open from the URL hash, so each one has a link you can share.
const caseStudyHash = (id: string) => `#case-study-${id}`;

const Projects = () => {
  const hash = useHash();
  const active = projects.find(({ id }) => caseStudyHash(id) === hash);

  return (
    <Section
      id="projects"
      title="Projects"
      intro="A selection of my apps. Open a case study to see what I built and how it fits together."
    >
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
        {projects.map((project) => {
          // Projects with a screenshot fill the first row, three across.
          const { screenshot } = project;
          return (
            <li
              key={project.id}
              className={`panel lift flex flex-col overflow-hidden ${
                screenshot
                  ? "md:max-lg:col-span-2 md:max-lg:flex-row lg:col-span-2"
                  : "lg:col-span-3"
              }`}
            >
              {screenshot && (
                <div className="flex h-72 shrink-0 items-start justify-center overflow-clip bg-glow/25 pt-8 md:max-lg:h-auto md:max-lg:w-60 md:max-lg:items-center md:max-lg:py-6">
                  <PhoneFrame screenshot={screenshot} />
                </div>
              )}

              <div className="flex grow flex-col p-6">
                <h3 className="text-2xl leading-tight font-bold">
                  {project.name}
                </h3>
                <p className="mt-2">{project.summary}</p>
                <p className="mt-3 text-muted">My role: {project.role}</p>
                <ul className="mt-3 mb-5 list-disc space-y-1 pl-5 marker:text-accent-text">
                  {project.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                <Tags items={project.tech} />
                <TodoNotes items={project.todos} />

                <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-6">
                  <ProjectLinks project={project} />
                  <a
                    href={caseStudyHash(project.id)}
                    aria-label={`Read case study: ${project.name}`}
                    className="text-link py-2"
                  >
                    Read case study
                  </a>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {active && (
        <CaseStudyDialog key={active.id} project={active} onClose={clearHash} />
      )}
    </Section>
  );
};

export default Projects;
