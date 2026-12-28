import { jobs } from "../data/portfolio";
import Section from "./Section";
import TodoNotes from "./TodoNotes";

const Experience = () => (
  <Section id="experience" title="Work Experience">
    <ol>
      {jobs.map((job) => {
        const current = job.end === "Present";
        return (
          <li
            key={job.company}
            className="group relative grid gap-x-10 pb-10 pl-8 last:pb-0 md:grid-cols-[10rem_1fr]"
          >
            <span
              aria-hidden
              className="absolute top-3 bottom-[-0.75rem] left-[0.4375rem] w-0.5 bg-line group-last:hidden"
            />
            <span
              aria-hidden
              className={`absolute top-1.5 left-0 size-4 rounded-full border-2 ${
                current ? "border-accent bg-accent" : "border-control bg-ground"
              }`}
            />
            <p className="text-muted">
              {job.start} - {job.end}
            </p>
            <div className="max-w-[42rem]">
              <h3 className="text-2xl leading-tight font-semibold">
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
