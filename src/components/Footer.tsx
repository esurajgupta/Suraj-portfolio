import { profile } from "../data/portfolio";

const Footer = () => (
  // The extra space at the bottom keeps the text clear of the chat bubble.
  <footer className="border-t border-line pt-8 pb-24 text-muted xl:pb-8">
    <div className="shell flex flex-wrap justify-between gap-x-8 gap-y-1">
      <p>
        © {new Date().getFullYear()} {profile.name}
      </p>
      <p>{profile.title}</p>
    </div>
  </footer>
);

export default Footer;
