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
    <Section id="projects" title="Projects">
      <ul className="grid gap-6 lg:grid-cols-3">
        {projects.map((project) => (
          <li
            key={project.id}
            className="flex flex-col overflow-hidden rounded-2xl bg-surface md:max-lg:flex-row"
          >
            <div className="flex h-60 items-start justify-center overflow-hidden bg-raised pt-8 md:max-lg:h-auto md:max-lg:w-64 md:max-lg:shrink-0">
              <PhoneFrame project={project} />
            </div>

            <div className="flex grow flex-col p-6">
              <h3 className="text-2xl leading-tight font-semibold">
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
        ))}
      </ul>

      {active && (
        <CaseStudyDialog key={active.id} project={active} onClose={clearHash} />
      )}
    </Section>
  );
};

export default Projects;
