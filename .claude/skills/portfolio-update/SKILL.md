---
name: portfolio-update
description: Review this portfolio site and suggest what needs updating, or make a content change everywhere it appears. Use when the user returns after a while, asks what is outdated or missing, or wants to change a job, title, project, skill, CV, photo, contact detail or any other content on the site.
---

# Update the portfolio

`CLAUDE.md` has the project map, the table of facts stored in more than one place, and the content rules. Follow it throughout.

Choose the path that fits the request:

- The user names a change, such as "I got a new job": go to **Make a change**.
- The user asks what to update, or gives no details: go to **Review**.

## Review

Only read in this step. Don't edit until the user picks what to update.

1. Get today's date with `date`. Run `git status --short` and `git log -5 --format='%ad %s' --date=short` to see what changed last.
2. Read `src/data/portfolio.ts`, `index.html` and `public/Suraj_CV.pdf`. Look at `public/og-image.jpg`.
3. Check for:
   - **Out of date:** work out the years since the earliest job's `start` and compare with `profile.experience`. Note how long ago the current job started and ask if it is still correct.
   - **Mismatches:** go through every row of the table in `CLAUDE.md`, including the CV.
   - **Missing:** list the `todos`, jobs with no `achievements`, and projects with no `screenshot`, `challenge` or `result`.
   - **Broken links:** request the Play Store, GitHub and live site URLs. LinkedIn blocks automated checks, so ask the user to open that one.
4. Reply with a short list, most important first: wrong facts, then mismatches, then missing content. For each item give what it says now, what to change, and whether you can do it or need something from the user.
5. Ask about changes the files can't show: a new job or promotion, new projects, new skills, new contact details, or a change in availability.
6. Finish by asking which items to update.

## Make a change

1. Collect the facts needed. Ask for all missing ones in a single message:
   - **New job:** title, company, city, start month, end month of the previous job, 2-3 achievements.
   - **New project:** name, one-line summary, role, three bullets, tech, links, screenshot, and the case study (problem, contribution, architecture, challenge, result).
   - **New CV:** the PDF file. Save it as `public/Suraj_CV.pdf` so the link keeps working, then compare it with the site.
   - **New photo:** the image file. Make the 480, 800 and 1400 px wide WebP versions, and check that the shape still matches `width` and `height` in `Hero.tsx`.
2. Edit `src/data/portfolio.ts` first, then every other place listed for that fact in `CLAUDE.md`.
3. Search for the old value with `grep -rn "<old value>" src index.html public --include='*.ts' --include='*.tsx' --include='*.html' --include='*.xml' --include='*.txt'` to catch anything missed.
4. Run `npm run lint` and `npm run build`. For layout changes, also check the page at phone and desktop widths.
5. Tell the user what changed and what only they can do, such as sending a new CV. Text inside the CV and `og-image.jpg` can't be edited as text, so always mention those when they no longer match.
6. If the project's structure changed, update `CLAUDE.md` too.

Commit, push or deploy only when the user asks. After a deploy, check that the live site shows the change.
