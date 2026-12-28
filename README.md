<img src="docs/banner.svg" alt="Suraj's portfolio, built with React, TypeScript and Vite" width="100%"/>

<h1 align="center">Suraj Kumar's Portfolio</h1>
<h3 align="center">A one-page portfolio site with an AI assistant that answers questions about my work</h3>

<p align="center">
  <a href="https://esuraj-dev.netlify.app/"><img src="https://img.shields.io/badge/Live_site-000000?style=for-the-badge&logo=netlify&logoColor=white" alt="Live site"/></a>
  <a href="https://www.linkedin.com/in/esurajkumarmca/"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"/></a>
</p>

### Features

<img align="right" src="docs/chat.svg" alt="The chat widget calls a Netlify Function, which calls the AI gateway" width="45%"/>

- 💬 **AI chat assistant** that streams its answers

- 📱 **Project case studies**, each with its own shareable link

- 🌗 **Light and dark themes** with a toggle

- 📬 **Contact form** handled by Netlify Forms

- 📝 **One content file** for the page and the assistant

<br clear="both"/>

### Built with

<p align="left">
  <a href="https://react.dev"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg" alt="React" title="React" width="40" height="40"/></a>
  <a href="https://www.typescriptlang.org"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg" alt="TypeScript" title="TypeScript" width="40" height="40"/></a>
  <a href="https://vite.dev"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/vitejs/vitejs-original.svg" alt="Vite" title="Vite" width="40" height="40"/></a>
  <a href="https://tailwindcss.com"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/tailwindcss/tailwindcss-original.svg" alt="Tailwind CSS" title="Tailwind CSS" width="40" height="40"/></a>
  <a href="https://www.netlify.com"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/netlify/netlify-original.svg" alt="Netlify" title="Netlify" width="40" height="40"/></a>
  <a href="https://eslint.org"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/eslint/eslint-original.svg" alt="ESLint" title="ESLint" width="40" height="40"/></a>
</p>

### Run it locally

```bash
git clone https://github.com/esurajgupta/Suraj-portfolio.git
cd Suraj-portfolio
npm install
npm run dev
```

The chat assistant and contact form only work on Netlify. On localhost they show an error, so test them on a deploy preview.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the local server and shows notes for missing content |
| `npm run build` | Type-checks and builds the site into `dist/` |
| `npm run lint` | Runs ESLint |
| `npm run preview` | Serves the production build locally |

### Project structure

| Path | What's there |
|---|---|
| `src/data/portfolio.ts` | Page content: profile, jobs, projects, skills and education |
| `src/components/` | Page sections and the chat widget |
| `src/hooks/` | Theme switching and chat streaming |
| `src/index.css` | Colours for both themes and shared styles |
| `netlify/functions/chat.mts` | Chat assistant: prompt, model and limits |
| `index.html` | Search and link-preview tags |
| `public/` | CV, icons, fonts and link-preview image |

### Updating the content

Most changes only need `src/data/portfolio.ts`. The assistant reads the same file, so it picks up the changes on the next deploy. The job title, headline and employer also appear in `index.html`, so update both.
