import { FaEnvelope, FaLocationDot, FaPhone } from "react-icons/fa6";
import { profile } from "../data/portfolio";
import ContactForm from "./ContactForm";
import Section from "./Section";
import SocialLinks from "./SocialLinks";

const details = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    Icon: FaEnvelope,
  },
  {
    label: "Phone",
    value: profile.phone.label,
    href: profile.phone.href,
    Icon: FaPhone,
  },
  { label: "Location", value: profile.location, Icon: FaLocationDot },
];

const Contact = () => (
  <Section
    id="contact"
    title="Get in touch"
    intro={`${profile.availability}.`}
    beams
  >
    <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-10">
      <div>
        <ul className="mb-8 space-y-5">
          {details.map(({ label, value, href, Icon }) => (
            <li key={label} className="flex items-center gap-4">
              <span className="icon-circle">
                <Icon aria-hidden />
              </span>
              <div className="min-w-0">
                <p className="font-bold">{label}</p>
                {href ? (
                  <a
                    href={href}
                    className="wrap-anywhere text-muted underline-offset-4 hover:text-ink hover:underline"
                  >
                    {value}
                  </a>
                ) : (
                  <p className="text-muted">{value}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
        <SocialLinks />
      </div>
      <ContactForm />
    </div>
  </Section>
);

export default Contact;
