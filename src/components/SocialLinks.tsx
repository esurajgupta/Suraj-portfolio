import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { profile } from "../data/portfolio";

const links = [
  { label: "GitHub profile", href: profile.github, Icon: FaGithub },
  { label: "LinkedIn profile", href: profile.linkedin, Icon: FaLinkedinIn },
];

const SocialLinks = () => (
  <ul className="flex gap-3">
    {links.map(({ label, href, Icon }) => (
      <li key={href}>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="btn-secondary flex size-12 items-center justify-center rounded-xl text-xl transition-colors"
        >
          <Icon aria-hidden />
        </a>
      </li>
    ))}
  </ul>
);

export default SocialLinks;
