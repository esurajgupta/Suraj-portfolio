import { useLayoutEffect, useRef } from "react";
import { FaXmark } from "react-icons/fa6";
import type { Project } from "../data/portfolio";
import ProjectLinks from "./ProjectLinks";
import Tags from "./Tags";
import TodoNotes from "./TodoNotes";

interface CaseStudyDialogProps {
  project: Project;
  onClose: () => void;
}

const CaseStudyDialog = ({ project, onClose }: CaseStudyDialogProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { problem, contribution, architecture, challenge, result } =
    project.caseStudy;

  const parts: { title: string; content?: string | string[] }[] = [
    { title: "Problem", content: problem },
    { title: "My contribution", content: contribution },
    { title: "Architecture", content: architecture },
    { title: "Challenge", content: challenge },
    { title: "Result", content: result },
  ];

  // Closing before unmount lets the browser return focus to the opening link.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="case-study-title"
      // `close` fires late, so ignore it if the dialog has been reopened since.
      onClose={() => !dialogRef.current?.open && onClose()}
      onClick={(event) =>
        event.target === event.currentTarget && event.currentTarget.close()
      }
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-2xl bg-surface text-ink backdrop:bg-black/70"
    >
      <div className="p-6 md:p-10">
        <div className="flex items-start justify-between gap-4">
          <h2
            id="case-study-title"
            className="wide text-3xl leading-tight font-bold"
          >
            {project.name}
          </h2>
          <button
            type="button"
            aria-label="Close case study"
            onClick={() => dialogRef.current?.close()}
            className="-mt-2 -mr-2 flex size-12 shrink-0 items-center justify-center rounded-xl text-2xl hover:bg-raised"
          >
            <FaXmark aria-hidden />
          </button>
        </div>
        <p className="mt-2 text-xl text-muted">{project.summary}</p>

        <div className="mt-8 space-y-6">
          {parts.map(
            ({ title, content }) =>
              content && (
                <section key={title}>
                  <h3 className="mb-1 text-xl font-semibold">{title}</h3>
                  {Array.isArray(content) ? (
                    <ul className="list-disc space-y-1 pl-5 marker:text-accent-text">
                      {content.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p>{content}</p>
                  )}
                </section>
              ),
          )}
        </div>

        <TodoNotes items={project.todos} />

        <div className="mt-8">
          <Tags items={project.tech} />
        </div>
        <div className="mt-6 flex flex-wrap gap-3 empty:hidden">
          <ProjectLinks project={project} />
        </div>
      </div>
    </dialog>
  );
};

export default CaseStudyDialog;
