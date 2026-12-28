import {
  FaArrowRight,
  FaCheck,
  FaDisplay,
  FaMobileScreen,
  FaServer,
} from "react-icons/fa6";
import { aiService, services } from "../data/portfolio";
import Section from "./Section";

const icons = { mobile: FaMobileScreen, web: FaDisplay, backend: FaServer };

const Services = () => (
  <Section
    id="services"
    title="What I do"
    intro="Mobile is my main focus, and I also build the web front ends and back-end services around the app."
  >
    <div className="grid gap-5 lg:grid-cols-[2.1fr_1fr]">
      <ul className="grid gap-5 md:grid-cols-3">
        {services.map(({ id, title, text }) => {
          const Icon = icons[id];
          return (
            <li key={id} className="panel lift p-6">
              <span className="icon-circle">
                <Icon aria-hidden />
              </span>
              <h3 className="mt-6 text-xl font-bold">{title}</h3>
              <p className="mt-2 text-muted">{text}</p>
            </li>
          );
        })}
      </ul>

      <div className="panel panel-accent lift flex flex-col p-6 text-on-accent">
        <h3 className="text-2xl font-bold">{aiService.title}</h3>
        <p className="mt-2 font-medium">{aiService.text}</p>
        <ul className="mt-5 mb-7 space-y-2 font-medium">
          {aiService.points.map((point) => (
            <li key={point} className="flex items-center gap-3">
              <FaCheck aria-hidden className="shrink-0" />
              {point}
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="btn mt-auto self-start bg-on-accent text-accent outline-offset-4 hover:underline focus-visible:outline-on-accent"
        >
          Get in touch
          <FaArrowRight aria-hidden />
        </a>
      </div>
    </div>
  </Section>
);

export default Services;
