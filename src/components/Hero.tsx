import { FaArrowRight, FaDownload, FaLocationDot } from "react-icons/fa6";
import photo480 from "../assets/suraj-480.webp";
import photo800 from "../assets/suraj-800.webp";
import photo1400 from "../assets/suraj-1400.webp";
import { profile } from "../data/portfolio";
import Atom from "./Atom";
import Beams from "./Beams";
import GooglePlayLogo from "./GooglePlayLogo";
import SocialLinks from "./SocialLinks";

// "4+ Years Experience" and "20+ apps on Google Play" become a figure and its label.
const [years] = profile.experience.split(" Years");
const [published] = profile.shipped.split(" apps");

const Hero = () => (
  <section aria-label="Introduction" className="relative isolate">
    <Beams />
    <div className="shell grid gap-10 py-8 md:py-10 lg:grid-cols-[1fr_1.15fr] lg:items-center xl:gap-12">
      <div>
        <h1 className="text-[clamp(3.25rem,15vw,6rem)] leading-[1.02] font-bold tracking-[-0.04em] lg:text-[clamp(5rem,7vw,8rem)]">
          {profile.name}
        </h1>
        <p className="mt-5 text-xl font-semibold text-balance text-accent-text md:text-2xl">
          {profile.title}
        </p>
        <p className="mt-4 max-w-[34rem] text-lg text-muted">
          {profile.headline}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href="#projects" className="btn btn-primary">
            View projects
            <FaArrowRight aria-hidden />
          </a>
          <a href={profile.cvUrl} download className="btn btn-secondary">
            <FaDownload aria-hidden />
            Download CV
          </a>
          <SocialLinks />
        </div>

        <p className="mt-8 flex items-center gap-3">
          <span
            aria-hidden
            className="size-2.5 shrink-0 rounded-full bg-accent ring-4 ring-accent/25"
          />
          {profile.availability}
        </p>
      </div>

      <div className="@container space-y-4">
        <div className="panel lift overflow-hidden">
          <img
            src={photo800}
            srcSet={`${photo480} 480w, ${photo800} 800w, ${photo1400} 1400w`}
            sizes="(min-width: 1024px) 50vw, 92vw"
            width={1400}
            height={1120}
            alt={profile.name}
            fetchPriority="high"
            className="photo h-auto w-full"
          />
        </div>
        <div className="grid grid-cols-2 gap-4 @lg:grid-cols-[1.5fr_1fr_1fr]">
          <div className="panel lift col-span-2 flex items-center justify-between overflow-hidden pl-6 @lg:col-span-1">
            <p className="py-5">
              <span className="flex items-center gap-3 text-4xl font-bold">
                <GooglePlayLogo className="h-9 shrink-0" />
                {published}
              </span>
              <span className="mt-1 block">apps on Google Play</span>
            </p>
            <Atom className="-my-4 -mr-6 w-32 shrink-0" />
          </div>
          <p className="panel lift p-5">
            <span className="block text-4xl font-bold">{years}</span>
            <span className="mt-1 block">years of experience</span>
          </p>
          <p className="panel lift p-5">
            <FaLocationDot
              aria-hidden
              className="my-1.5 text-3xl text-accent-text"
            />
            <span className="mt-1 block">{profile.location}</span>
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
