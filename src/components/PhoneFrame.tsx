import type { Project } from "../data/portfolio";

/** A phone showing an app screenshot. */
const PhoneFrame = ({
  screenshot,
}: {
  screenshot: NonNullable<Project["screenshot"]>;
}) => (
  <div className="photo aspect-[9/19] w-48 shrink-0 overflow-hidden rounded-[1.75rem] border-[5px] border-bezel bg-surface outline-1 outline-control">
    <img
      src={screenshot.src}
      alt={screenshot.alt}
      loading="lazy"
      className="size-full object-cover object-top"
    />
  </div>
);

export default PhoneFrame;
