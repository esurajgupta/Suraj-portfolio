import type { Project } from "../data/portfolio";

/** Shows the app screenshot, or a splash screen with the app's name until there is one. */
const PhoneFrame = ({ project }: { project: Project }) => (
  <div className="aspect-[9/19] w-44 shrink-0 overflow-hidden rounded-[1.75rem] border-[5px] border-ground bg-surface outline-1 outline-control">
    {project.screenshot ? (
      <img
        src={project.screenshot.src}
        alt={project.screenshot.alt}
        loading="lazy"
        className="size-full object-cover object-top"
      />
    ) : (
      <div
        aria-hidden
        className="flex h-60 items-center justify-center text-2xl font-bold"
      >
        {project.name}
      </div>
    )}
  </div>
);

export default PhoneFrame;
