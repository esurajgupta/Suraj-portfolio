import { jobs } from "../data/portfolio";
import Section from "./Section";
import TodoNotes from "./TodoNotes";

const Experience = () => (
  <Section id="experience" title="Work experience">
    <ol className="grid gap-5 xl:grid-cols-3">
      {jobs.map((job) => {
        const current = job.end === "Present";
        return (
          <li
            key={job.company}
            className={`panel lift grid content-start gap-x-10 gap-y-3 p-6 md:p-8 md:max-xl:grid-cols-[12rem_1fr] ${
              current ? "" : "[--panel-fill:linear-gradient(var(--color-ground),var(--color-ground))]"
            }`}
          >
            <p
              className={
                current ? "font-semibold text-accent-text" : "text-muted"
              }
            >
              {job.start} - {job.end}
            </p>
            <div>
              <h3 className="text-2xl leading-tight font-bold">
                {job.title}
              </h3>
              <p className="mt-1 text-muted">
                {job.company}, {job.location}
              </p>
              {job.summary && <p className="mt-3">{job.summary}</p>}
              {job.achievements.length > 0 && (
                <ul className="mt-3 list-disc space-y-1 pl-5 marker:text-accent-text">
                  {job.achievements.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              <TodoNotes items={job.todos} />
            </div>
          </li>
        );
      })}
    </ol>
  </Section>
);

export default Experience;
