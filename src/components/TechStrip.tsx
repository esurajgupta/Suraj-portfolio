import {
  SiFirebase,
  SiFlutter,
  SiJavascript,
  SiReact,
  SiSpringboot,
  SiTypescript,
} from "react-icons/si";

const technologies = [
  { name: "React Native", Icon: SiReact },
  { name: "TypeScript", Icon: SiTypescript },
  { name: "JavaScript", Icon: SiJavascript },
  { name: "Flutter", Icon: SiFlutter },
  { name: "Spring Boot", Icon: SiSpringboot },
  { name: "Firebase", Icon: SiFirebase },
];

const TechStrip = () => (
  <div className="border-y border-line py-5">
    <ul
      aria-label="Main technologies"
      className="shell grid grid-cols-2 gap-x-6 gap-y-5 text-muted sm:grid-cols-3 lg:flex lg:justify-between"
    >
      {technologies.map(({ name, Icon }) => (
        <li key={name} className="flex items-center gap-2.5 font-semibold">
          <Icon aria-hidden className="shrink-0 text-2xl" />
          {name}
        </li>
      ))}
    </ul>
  </div>
);

export default TechStrip;
