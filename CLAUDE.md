# Suraj Kumar's portfolio

One-page portfolio site: React 19, TypeScript, Vite, Tailwind CSS 4. The only backend is one Netlify Function, for the chat assistant.
Live at https://esuraj-dev.netlify.app/ (Netlify).

When the user wants to update the site, or asks what is out of date, use the `portfolio-update` skill.

## Commands

- `npm run dev`: local server. Also shows TODO notes for missing content.
- `npm run lint` and `npm run build`: both must pass before a change is done. There are no tests.

## Where things are

- `src/data/portfolio.ts`: all page content (profile, stats, services, jobs, projects, skills, education, nav links). Most updates only touch this file.
- `index.html`: title, description, Open Graph and Twitter tags, JSON-LD, and the hidden Netlify form.
- `src/components/`: one component per section. `src/App.tsx` sets the order. `Beams.tsx` (light beams) and `Atom.tsx` (3D React atom) are decoration.
- `src/index.css`: light colours (`@theme`), dark colours (`[data-theme="dark"]`) and shared utilities (`btn`, `field`, `icon-circle`, `lift`, `panel`, `panel-accent`, `shell`, `text-link`).
- `src/hooks/usePauseOffscreen.ts`: pauses the moving border light on `panel` boxes that are off screen.
- `src/hooks/useTheme.ts`: light/dark switching. A script in `index.html` sets the theme before the first paint; visitors see the dark theme until they use the toggle.
- `public/`: CV, link-preview image, icons, font, sitemap.

## Facts stored in more than one place

Nothing keeps these in sync. When one changes, check the others.

| Fact | Places |
| --- | --- |
| Job title | `profile.title`; `index.html` title, `og:title`, `og:image:alt`, `twitter:title`, JSON-LD `jobTitle`; text inside `public/og-image.jpg`; CV |
| Headline | `profile.headline`; `index.html` description, `og:description`, `twitter:description` |
| Employer | `jobs`; JSON-LD `worksFor`; CV |
| Years of experience | `profile.experience`; CV |
| Number of apps built and published | `profile.shipped`; `stats`; `services` text. These are Suraj's totals; `projects` shows only a selection |
| Google Play downloads and ratings (checked December 2026) | Fan4ever and Irukkaa `caseStudy.result`; the Play Store listings |
| Fan4ever result (15% more daily users) | Fan4ever `caseStudy.result`; CV |
| Katara results (25%, 15%) | `stats`; Katara `caseStudy.result`; CV |
| Main skills | `skillGroups`; `services` and `aiService`; `TechStrip.tsx`; JSON-LD `knowsAbout`; CV |
| Education | `education`; JSON-LD `alumniOf`; CV |
| Email, phone, GitHub, LinkedIn | `profile` (phone has both `label` and `href`); JSON-LD `sameAs`; CV |
| City | `profile.location`; JSON-LD `address`; `index.html` description |
| Photo | `src/assets/suraj-480.webp`, `-800`, `-1400` (5:4, made from `suraj.jpg`); `public/og-image.jpg` |
| Site URL | `index.html` canonical, `og:url`, image URLs, JSON-LD; `public/robots.txt`; `public/sitemap.xml` |
| Page background | `--color-ground` (light and dark) in `src/index.css`; `theme-color` tag in `index.html` (dark); `public/og-image.jpg` (dark) |
| Accent colour | `--color-accent` and `--color-accent-text` in `src/index.css`; `public/favicon.svg`; `public/apple-touch-icon.png`; `public/og-image.jpg` |
| Contact form fields | `src/components/ContactForm.tsx`; hidden form in `index.html` |

## Rules

- Never invent achievements, numbers, dates or roles. If a fact is missing, ask the user or leave a `todos` entry.
- Keep `todos` behind `import.meta.env?.DEV` so they stay out of production. Delete a todo once its fact is added.
- `Hero.tsx` splits `profile.experience` at " Years" and `profile.shipped` at " apps", so keep those words in them.
- The current job has `end: "Present"`, which highlights its card. Jobs are listed newest first.
- `Experience.tsx` uses `job.company` as the React key. Two jobs at one company, such as a promotion, need a different key.
- Each project has exactly three `bullets`. Its `id` is part of a shareable link (`#case-study-<id>`), so don't rename it.
- Use the colour tokens in `src/index.css`, not hard-coded colours. Use `accent` for fills, `accent-text` for text and `on-accent` for text on a fill, and check changes in both themes. Keep labels, focus styles and alt text accessible.

## Chat assistant

- `netlify/functions/chat.mts`: `SYSTEM_PROMPT`, model and limits. It answers from `src/data/portfolio.ts`, so content updates reach it on the next deploy.
- `chat` in `src/data/portfolio.ts`: panel title, note and starter questions.
- `src/components/ChatWidget.tsx`, `ChatPanel.tsx` and `src/hooks/useChat.ts`: the bubble, the panel and the streaming.
- The AI runs through Netlify AI Gateway, which sets the key itself and uses the Netlify account's credits. When credits run out, the chat shows an error with the email address; the rest of the page is unaffected.
- With `npm run dev`, questions always fail because the function isn't running. That is expected. Test on a Netlify deploy preview.
- The function loads `portfolio.ts` outside Vite, so don't import images there, and keep the `?.` in `import.meta.env?.DEV`.

## Contact form

Netlify Forms receives the messages. Form detection is turned on in Netlify, and forms are registered at deploy time, so field changes need a redeploy. On localhost, submitting always fails with a 404. That is expected.
