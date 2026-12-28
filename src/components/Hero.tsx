import {
  FaBriefcase,
  FaDownload,
  FaGooglePlay,
  FaLocationDot,
} from "react-icons/fa6";
import photo240 from "../assets/suraj-240.webp";
import photo480 from "../assets/suraj-480.webp";
import photo720 from "../assets/suraj-720.webp";
import { profile } from "../data/portfolio";
import SocialLinks from "./SocialLinks";

const facts = [
  { text: profile.experience, Icon: FaBriefcase },
  { text: profile.shipped, Icon: FaGooglePlay },
  { text: profile.location, Icon: FaLocationDot },
];

const Hero = () => (
  <section aria-label="Introduction" className="py-10 md:py-16 lg:py-24">
    <div className="shell grid gap-6 lg:grid-cols-[1fr_19rem] lg:items-center lg:gap-14">
      <img
        src={photo480}
        srcSet={`${photo240} 240w, ${photo480} 480w, ${photo720} 720w`}
        sizes="(min-width: 1024px) 304px, 112px"
        width={480}
        height={583}
        alt={profile.name}
        fetchPriority="high"
        className="size-28 rounded-3xl object-cover object-[50%_30%] lg:order-last lg:h-auto lg:w-full lg:rounded-[2.5rem]"
      />

      <div>
        <h1 className="stretch-in wide text-[clamp(2.5rem,12vw,5.75rem)] leading-none font-extrabold tracking-tight whitespace-nowrap">
          {profile.name}
        </h1>
        <p className="mt-3 text-xl font-semibold text-balance text-accent-text md:text-2xl">
          {profile.title}
        </p>
        <p className="mt-5 max-w-[38rem] text-xl leading-normal text-muted md:text-2xl md:leading-normal">
          {profile.headline}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn btn-primary">
            View Projects
          </a>
          <a href={profile.cvUrl} download className="btn btn-secondary">
            <FaDownload aria-hidden />
            Download CV
          </a>
          <SocialLinks />
        </div>

        <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-2">
          {facts.map(({ text, Icon }) => (
            <li key={text} className="flex items-center gap-2.5">
              <Icon aria-hidden className="text-muted" />
              {text}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default Hero;
