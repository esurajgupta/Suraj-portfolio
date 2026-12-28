/**
 * All site content lives here. Edit this file to update the page.
 *
 * `todos` list facts that are still missing. They show on the page in
 * `npm run dev` only and are stripped from the production build.
 *
 * The chat assistant (netlify/functions/chat.mts) answers from this file too.
 * It runs outside Vite, so don't import images here, and keep the `?.` in
 * `import.meta.env?.DEV`.
 *
 * The title, description and JSON-LD for search engines are in index.html;
 * keep them in step when you change your title or employer.
 */

export interface Link {
  label: string;
  href: string;
}

export interface Job {
  title: string;
  company: string;
  location: string;
  start: string;
  end: string;
  summary?: string;
  achievements: string[];
  todos: string[];
}

export interface CaseStudy {
  problem?: string;
  contribution: string[];
  architecture: string[];
  challenge?: string;
  result?: string;
}

export interface Project {
  id: string;
  name: string;
  summary: string;
  role: string;
  bullets: [string, string, string];
  tech: string[];
  /** Put the image in public/ and set `src` to its path, such as "/fan4ever.webp". Portrait, about 9:19. Projects with one come first. */
  screenshot?: { src: string; alt: string };
  playStoreUrl?: string;
  websiteUrl?: string;
  githubUrl?: string;
  caseStudy: CaseStudy;
  todos: string[];
}

export interface SkillGroup {
  name: string;
  skills: { name: string; core?: boolean }[];
}

export interface Degree {
  title: string;
  school: string;
  years: string;
  grade: string;
}

export const profile = {
  name: "Suraj Kumar",
  title: "Full Stack & Mobile Developer",
  headline:
    "I build mobile and web apps, from React Native and React front ends to Java and Spring Boot back ends.",
  location: "Bengaluru, India",
  experience: "4+ Years Experience",
  shipped: "20+ apps on Google Play",
  availability: "Open to opportunities, remote or on-site",
  cvUrl: "/Suraj_CV.pdf",
  email: "esurajkumarmca@gmail.com",
  phone: { label: "+91 85818 82242", href: "tel:+918581882242" },
  github: "https://github.com/esurajgupta",
  linkedin: "https://www.linkedin.com/in/esurajkumarmca/",
};

/** The header also has a "Get in touch" button that links to #contact. */
export const navLinks: Link[] = [
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
];

export const chat = {
  title: "Ask about Suraj",
  note: "AI answers, based on this page. They can be wrong.",
  starters: [
    "What did he build at Tecnotree?",
    "Which apps has he published?",
    "How has he used React Native?",
    "Is he open to new roles?",
  ],
};

export const jobs: Job[] = [
  {
    title: "Senior Software Developer",
    company: "Tecnotree Convergence Pvt Ltd",
    location: "Bengaluru",
    start: "Oct 2025",
    end: "Present",
    achievements: [
      "Develop B2B and B2C telecom products, including a selfcare app, with React Native, Java and Spring Boot",
      "Integrated an AI chatbot into a React web application as an in-app chat assistant",
      "Building MCP servers for trouble-ticket and party interaction APIs, so AI assistants can report status",
    ],
    todos: [],
  },
  {
    title: "Software Developer",
    company: "ImpulseIdea Global Pvt Ltd",
    location: "Bengaluru",
    start: "Jul 2024",
    end: "Oct 2025",
    achievements: [
      "Built Fan4ever, a badminton app with live scores over MQTT and Razorpay booking payments",
      "Developed Irukkaa, a blue-collar jobs app with role-based registration and real-time job alerts",
    ],
    todos: [],
  },
  {
    title: "Software Engineer",
    company: "TekAfforde Solutions Pvt Ltd",
    location: "Bengaluru",
    start: "Feb 2023",
    end: "Jun 2024",
    achievements: [
      "Built Katara, a tourism app, and migrated its authentication and data to Firebase",
      "Developed Club-admin, a court booking app with push notifications and revenue reports",
    ],
    todos: [],
  },
];

export const projects: Project[] = [
  {
    id: "fan4ever",
    name: "Fan4ever",
    summary:
      "A social sports app where badminton fans follow tournaments and book courts.",
    role: "React Native development",
    bullets: [
      "Live match scores in real time over MQTT",
      "Court reservation based on the user's location",
      "Razorpay payments for bookings and registrations",
    ],
    tech: [
      "React Native",
      "Firebase",
      "MQTT",
      "Razorpay",
      "Java",
      "Spring Boot",
      "Kafka",
      "Elasticsearch",
    ],
    screenshot: {
      src: "/fan4ever.webp",
      alt: "Fan4ever home screen with an upcoming badminton tournament",
    },
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.fan4ever&hl=en_IN",
    websiteUrl: "https://www.fan4ever.com/",
    caseStudy: {
      problem:
        "Badminton fans needed one place to follow tournaments, keep up with live matches and reserve a court nearby.",
      contribution: [
        "Built the React Native app, including tournament and match updates",
        "Added court reservation based on the user's location, with map integration",
        "Used MQTT to deliver live score updates",
        "Integrated Razorpay for booking and registration payments",
        "Set up push notifications",
      ],
      architecture: [
        "React Native mobile app",
        "MQTT for live scores",
        "Firebase",
        "Java and Spring Boot services with Kafka and Elasticsearch",
        "Razorpay for payments",
      ],
      challenge:
        "Live scores change point by point, and many fans follow the same match. MQTT pushes each update to the app as it happens, so the app doesn't have to keep asking the server.",
      result:
        "Daily active users rose 15% during tournaments. Published on Google Play, with 10K+ downloads and a 4.7 rating (December 2026).",
    },
    todos: [],
  },
  {
    id: "irukkaa",
    name: "Irukkaa",
    summary:
      "A job platform where blue-collar workers and employers find each other.",
    role: "React Native development",
    bullets: [
      "Separate registration for workers and resource owners",
      "Real-time job alerts matched to interests",
      "Firebase login and push notifications",
    ],
    tech: [
      "React Native",
      "Firebase",
      "Java",
      "Spring Boot",
      "Kafka",
      "Elasticsearch",
    ],
    screenshot: {
      src: "/irukkaa.webp",
      alt: "Irukkaa screen confirming that a job was posted",
    },
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.oodatek.irukkaa&hl=en_IN",
    websiteUrl: "https://www.irukkaa.com/",
    caseStudy: {
      problem:
        "Blue-collar workers and the people hiring them needed a simple way to find and post jobs across agriculture, construction and manufacturing.",
      contribution: [
        "Built the React Native app for finding and posting jobs",
        "Implemented role-based registration for workers and resource owners",
        "Added real-time job alerts",
        "Built local product promotion and community features",
        "Integrated Firebase for secure login and push notifications",
      ],
      architecture: [
        "React Native mobile app",
        "Firebase for login and push notifications",
        "Java and Spring Boot services with Kafka and Elasticsearch",
      ],
      challenge:
        "One app had to serve two kinds of user: workers looking for jobs and the people hiring them. Role-based registration gives each their own sign-up, and job alerts are matched to the user's interests.",
      result:
        "Published on Google Play, with 10K+ downloads and a 4.0 rating (December 2026).",
    },
    todos: [],
  },
  {
    id: "katara",
    name: "Katara",
    summary:
      "A tourism app for exploring Katara cultural village and its events.",
    role: "Flutter development",
    bullets: [
      "Museums, monuments, places to visit and events",
      "Simpler event registration",
      "Login and data migrated to Firebase",
    ],
    tech: ["Flutter", "Strapi", "Firebase"],
    screenshot: {
      src: "/katara.webp",
      alt: "Katara website on a phone, showing upcoming exhibitions",
    },
    websiteUrl: "https://katara.net/en/",
    caseStudy: {
      problem:
        "Visitors to Katara, the cultural village in Doha, Qatar, needed one place to explore its venues and events and to register.",
      contribution: [
        "Built the mobile app, covering museums, monuments, places to visit and events",
        "Streamlined the event registration process",
        "Migrated authentication and data management to Firebase",
      ],
      architecture: [
        "Flutter mobile app",
        "Strapi for content management",
        "Firebase for authentication and data",
      ],
      challenge:
        "Login and data had to move to Firebase while content stayed in Strapi, so the app works with two back ends.",
      result:
        "Event participation rose 25%, and user retention rose 15% within three months of launch.",
    },
    todos: [],
  },
  {
    id: "club-admin",
    name: "Club-admin",
    summary: "A badminton court booking app with built-in revenue reports.",
    role: "React Native development",
    bullets: [
      "Court booking and cancellation",
      "Daily, weekly and monthly revenue reports",
      "Email login and push notifications",
    ],
    tech: [
      "React Native",
      "TanStack",
      "Firebase",
      "Java",
      "Spring Boot",
      "Kafka",
      "Elasticsearch",
    ],
    caseStudy: {
      problem:
        "Badminton clubs needed to manage court bookings and see how much revenue they bring in.",
      contribution: [
        "Implemented email-based login and logout",
        "Built court booking, cancellation and push notifications",
        "Integrated revenue tracking with daily, weekly and monthly reports",
      ],
      architecture: [
        "React Native mobile app with TanStack",
        "Firebase",
        "Java and Spring Boot services with Kafka and Elasticsearch",
      ],
      challenge:
        "Clubs look at the same bookings in two ways: court by court during the day, and as revenue over time. The app covers both, with booking and cancellation alongside daily, weekly and monthly reports.",
    },
    todos: [],
  },
  {
    id: "digital-selfcare",
    name: "Digital Selfcare",
    summary:
      "A telecom app for registering a SIM, recharging and adding services.",
    role: "React Native development",
    bullets: [
      "SIM registration and management",
      "Real-time mobile recharges",
      "Add-on services",
    ],
    tech: ["React Native", "REST APIs"],
    caseStudy: {
      problem:
        "Telecom customers needed to register a SIM, recharge and add services from their phone.",
      contribution: [
        "Developed the cross-platform app for SIM registration, mobile recharges and add-on services",
        "Built the user interface in React Native",
        "Integrated secure REST APIs for real-time recharges and SIM management",
      ],
      architecture: [
        "React Native mobile app",
        "REST APIs for recharges and SIM management",
      ],
      challenge:
        "Recharges and SIM details are sensitive, and customers expect a recharge to show up right away. The app uses secure REST APIs to handle both in real time.",
    },
    todos: [],
  },
];

/** Large figures under the hero. The app count is Suraj's total, not only the projects above. The percentages come from the Katara case study. */
export const stats = [
  { value: "20+", label: "Mobile apps built" },
  { value: "25%", label: "Rise in event participation, Katara app" },
  { value: "15%", label: "Rise in user retention, Katara app" },
];

/** Each `id` has an icon in Services.tsx. */
export const services = [
  {
    id: "mobile",
    title: "Mobile apps",
    text: "Cross-platform apps in React Native and Flutter, with 20+ on Google Play.",
  },
  {
    id: "web",
    title: "Web apps",
    text: "React and TypeScript front ends, working with REST and GraphQL APIs.",
  },
  {
    id: "backend",
    title: "Backend and real time",
    text: "Java and Spring Boot, Firebase, and live updates over MQTT.",
  },
] as const;

export const aiService = {
  title: "AI integration",
  text: "I add AI to products people already use.",
  points: [
    "In-app chat assistants",
    "MCP servers for existing APIs",
    "Generative AI and RAG",
  ],
};

export const skillGroups: SkillGroup[] = [
  {
    name: "Mobile",
    skills: [
      { name: "React Native", core: true },
      { name: "Flutter" },
      { name: "Expo" },
      { name: "Android Studio" },
      { name: "Xcode" },
    ],
  },
  {
    name: "Frontend",
    skills: [
      { name: "React", core: true },
      { name: "TypeScript", core: true },
      { name: "JavaScript", core: true },
      { name: "Vue.js" },
      { name: "Redux Toolkit" },
      { name: "Context API" },
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "Tailwind CSS" },
      { name: "Sass" },
    ],
  },
  {
    name: "Backend",
    skills: [
      { name: "Java" },
      { name: "Spring Boot" },
      { name: "Node.js" },
      { name: "Strapi" },
      { name: "REST APIs" },
      { name: "GraphQL" },
      { name: "MQTT" },
      { name: "Microservices" },
    ],
  },
  {
    name: "AI Integration",
    skills: [
      { name: "MCP servers" },
      { name: "AI chatbots" },
      { name: "Generative AI" },
      { name: "RAG" },
    ],
  },
  {
    name: "Database & Cloud",
    skills: [
      { name: "PostgreSQL" },
      { name: "MySQL" },
      { name: "Firebase" },
      { name: "AWS (S3, EC2)" },
    ],
  },
  {
    name: "Tools",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "GitLab" },
      { name: "Bitbucket" },
      { name: "Jira" },
      { name: "Postman" },
      { name: "Figma" },
      { name: "Webpack" },
      { name: "Jest" },
      { name: "VS Code" },
      { name: "Google Play Console" },
      { name: "App Store deployment" },
    ],
  },
];

export const education: Degree[] = [
  {
    title: "Master of Computer Applications",
    school: "Kongu Engineering College",
    years: "2021 - 2023",
    grade: "GPA 7.8/10",
  },
  {
    title: "Bachelor of Computer Applications",
    school: "RLSY College, Bettiah",
    years: "2017 - 2020",
    grade: "GPA 7/10",
  },
];
