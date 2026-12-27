import { FaEnvelope, FaLocationDot, FaPhone } from "react-icons/fa6";
import { profile } from "../data/portfolio";
import ContactForm from "./ContactForm";
import Section from "./Section";
import SocialLinks from "./SocialLinks";

const Contact = () => (
  <Section id="contact" title="Contact">
    <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
      <div>
        <p className="text-xl">{profile.availability}.</p>
        <ul className="mt-6 mb-8 space-y-2">
          <li>
            <a
              href={`mailto:${profile.email}`}
              className="text-link inline-flex items-center gap-3 py-1.5"
            >
              <FaEnvelope aria-hidden className="shrink-0" />
              {profile.email}
            </a>
          </li>
          <li>
            <a
              href={profile.phone.href}
              className="text-link inline-flex items-center gap-3 py-1.5"
            >
              <FaPhone aria-hidden className="shrink-0" />
              {profile.phone.label}
            </a>
          </li>
          <li className="flex items-center gap-3 py-1.5">
            <FaLocationDot aria-hidden className="shrink-0 text-muted" />
            {profile.location}
          </li>
        </ul>
        <SocialLinks />
      </div>
      <ContactForm />
    </div>
  </Section>
);

export default Contact;
