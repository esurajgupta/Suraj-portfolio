import { profile } from "../data/portfolio";

const Footer = () => (
  <footer className="border-t border-line py-8 text-muted">
    <div className="shell flex flex-wrap justify-between gap-x-8 gap-y-1">
      <p>
        © {new Date().getFullYear()} {profile.name}
      </p>
      <p>{profile.title}</p>
    </div>
  </footer>
);

export default Footer;
