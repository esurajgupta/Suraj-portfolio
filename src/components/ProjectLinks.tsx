import { FaGithub, FaGlobe, FaGooglePlay } from "react-icons/fa6";
import type { Project } from "../data/portfolio";

const ProjectLinks = ({ project }: { project: Project }) => {
  const links = [
    {
      href: project.playStoreUrl,
      label: "View on Google Play",
      Icon: FaGooglePlay,
    },
    { href: project.websiteUrl, label: "Website", Icon: FaGlobe },
    { href: project.githubUrl, label: "View on GitHub", Icon: FaGithub },
  ];

  return links.map(
    ({ href, label, Icon }) =>
      href && (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label}: ${project.name}`}
          className="btn btn-secondary"
        >
          <Icon aria-hidden />
          {label}
        </a>
      ),
  );
};

export default ProjectLinks;
