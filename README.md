# Software Engineering — Engineering College

[Published website](https://webprograming-final.netlify.app/) · [Design-system showcase](https://webprograming-final.netlify.app/style-guide.html) · [Acceptance report](docs/acceptance.md)

![React 19, Vite, and i18next with RU and EN](docs/technology-badges.svg)

## Project Overview

This final web programming project introduces the Software Engineering program at Engineering College. It combines a program guide with a quiz and a browser-based terminal demonstration. The site is a responsive React single-page application with route navigation, local content, and Russian and English language options.

## Release verification

All seven Must scenarios in [SRS v3](docs/SRS.md) passed on Netlify on 13 December 2026. The [acceptance report](docs/acceptance.md) covers all 16 requirements. After publishing [robots.txt](https://webprograming-final.netlify.app/robots.txt) in `a403279`, three cold mobile Lighthouse runs produced a [median LCP of 2.254 seconds and SEO scores of 100](docs/evidence/release/robots-lighthouse.json).

The owner reported a successful manual check on a physical Android phone and discussed the remaining content questions with Amina. Overall acceptance remains **PARTIAL** because the available evidence does not establish publication permissions for identifiable photographs and partner logos.

[Development plan](docs/PLAN.md) · [Brand guide](docs/BRAND.md) · [Evidence](docs/evidence/README.md) · [Repository workflow](AGENTS.md) · [Skills](docs/skills.md) · [Development log](docs/log.md) · [Earliest recoverable version](docs/naive.md)

## Team Members and Responsibilities

| Team member | Contributions |
| --- | --- |
| Arslan (`arslan`) | Architecture, routing, responsive UI/UX, animations, EMI, IT Challenge, SE Terminal, localization infrastructure, accessibility fixes and release checks. |
| Amina (`amina`) | Research, fact-checking, photographs and RU/EN content for the curriculum, teachers, projects, achievements, news, career and contacts. See the [content report](docs/content-report.md) and [content guide](docs/content-guide.md). |

Git history also credits `F52` with repository initialization, a redesign, interactive improvements and pull request merges. The identity behind that label has not been independently established.

## Main Features

- Responsive navigation with a language switcher and persistent EMI preferences.
- Program overview, an interactive curriculum roadmap, technologies, and career information.
- Data-driven teacher, project, achievement, and news views with empty states for unpublished content.
- Contact information, a map, an FAQ, and a validated form that opens a draft in the visitor’s email client.
- An eight-question IT Challenge, SE Terminal with preset code examples, and EMI, the site’s digital companion.

## Website Pages

| Page | Route | What visitors can do |
| --- | --- | --- |
| Home | `/` | Explore the program and find links to admissions and interactive features. |
| About | `/about` | Read about the program’s benefits and graduate skills. |
| Curriculum | `/curriculum` | Explore the Software Engineering coursework for years 2 and 3. |
| Technologies | `/technologies` | Browse languages, libraries, and development tools. |
| Teachers | `/teachers` | Browse published teacher profiles. |
| Career | `/career` | Explore roles, skills, partners, and internship information when available. |
| Projects | `/projects` | Browse projects by category and find student profiles and achievements. |
| News | `/news` | Filter announcements, events, and other published updates. |
| News article | `/news/:id` | Read an individual article. |
| Contacts | `/contacts` | Find contact details, use the map and FAQ, or draft an email. |
| Interactive | `/interactive` | Take IT Challenge and try SE Terminal. |
| Not found | Other paths | Return to the home page from a localized 404. |

## Interactive IT Challenge

IT Challenge presents eight multiple-choice questions on programming fundamentals, Java, HTML, CSS, JavaScript, and Git. Visitors answer one question at a time and can track their progress. The final screen shows the score and a review with each selected answer, the correct answer, and an explanation. Review is available after all eight questions are submitted. The quiz can be restarted.

## SE Terminal

SE Terminal is a client-side demonstration that displays predefined snippets and outputs. It accepts the following commands and stores a short command history that visitors can revisit with **↑** and **↓**.

| Command | Action |
| --- | --- |
| `help` | Lists supported commands. |
| `about` | Describes Software Engineering. |
| `skills` | Lists relevant skills. |
| `clear` | Clears the visible terminal output. |
| `run java` | Shows a short Java program and its output. |
| `run python` | Shows a Python loop and its output. |
| `run javascript` | Shows a JavaScript array example and its output. |

The browser displays the bundled examples. The terminal does not execute arbitrary code or start a shell.

## Meet EMI

EMI is the website’s unofficial digital pet. She wears a white hood with illuminated ears and an `EMI` hoodie with an `EC` sleeve mark. Her dark digital face has glowing eye strips and pink freckles. A two-layer SVG halo frames the hood, and a light ring below suggests floating.

EMI floats, blinks, follows the pointer with her eyes and head, and can wave or type on a miniature laptop. Her face shows expressions and symbols such as a heart, a question mark, a code mark, a check mark, loading dots, and `Zzz`. She moves between the terminal and the quiz on the Interactive page and also appears on Home and Technologies. Quiz interactions stay neutral until the test is complete.

EMI has **42 contextual and ambient lines in both Russian and English** and follows the site's selected language. Messages type into a small bubble above her. She speaks at key moments and occasionally during idle time, with ambient messages paused during the quiz and sleep. **Menu → EMI Settings** lets visitors hide EMI, disable her animations, or turn off automatic messages. These preferences are stored locally, and animations honor the browser’s reduced-motion preference.

## Multilingual Support

| Language | Switcher | Locale | Translation catalog |
| --- | --- | --- | --- |
| Russian | RU | `ru` | [ru.json](src/locales/ru.json) |
| English | EN | `en` | [en.json](src/locales/en.json) |

i18next and react-i18next translate the interface, quiz, terminal feedback, and EMI dialogue. The site defaults to Russian and restores a saved Russian or English selection. It replaces any unsupported saved language with Russian. The selection updates the document language and page title. Content records can supply translations per field, as described in the [Content Guide](docs/content-guide.md).

## Technologies Used

| Technology | Role |
| --- | --- |
| React 19 and JavaScript | Components, state, and interaction logic. |
| React Router | Client-side routing and deep links. |
| Vite | Local development and production builds. |
| CSS, SVG, and Lucide React | Responsive layouts, animations, EMI artwork, and interface icons. |
| i18next and react-i18next | Localization and language switching. |
| Oxlint | Static lint checks. |
| Netlify | Public hosting with an SPA rewrite in `public/_redirects`. |
| Vercel | Optional static hosting with an SPA rewrite in [vercel.json](vercel.json). |

## Project Structure

```text
src/
  App.jsx                    Application routes
  i18n.js                    Language initialization and persistence
  pages/                     Route-level views
  components/
    home/                    Home page sections
    program/                 Program layouts and roadmap
    content/                 Listings, contact form, and empty states
    interactive/             IT Challenge and SE Terminal
    emi/                     Artwork, behavior, dialogue, and preferences
  data/                      Program content, content types, quiz, and terminal examples
  locales/                   Russian and English catalogs
  styles/                    Responsive and component styles
public/                      Static assets and image references
docs/                        Project guides and screenshots
```

## Installation and Local Development

Use Node.js **22.12 or newer** and npm.

```bash
git clone https://github.com/arslanalmazov19-ops/WebPrograming_Final.git
cd WebPrograming_Final
npm ci
npm run dev
```

On Windows PowerShell, use the npm command shim:

```powershell
git clone https://github.com/arslanalmazov19-ops/WebPrograming_Final.git
Set-Location WebPrograming_Final
npm.cmd ci
npm.cmd run dev
```

Open the URL printed by Vite, typically `http://localhost:5173`.

The default branch is `main`. For shared development, run `git switch feature/content`. Fetch from `origin` before starting work and integrate teammates' commits before pushing. Keep technical and content changes in separate commits so each can be reviewed independently.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Starts the development server. |
| `npm run lint` | Runs Oxlint. |
| `npm run build` | Writes the production build to `dist/`. |
| `npm run preview` | Serves the production build locally after a successful build. |

## AI Skills

The [skills guide](docs/skills.md) records the pinned sources, verified uses, and the status of automatic selection tests. The third-party versions are recorded in [skills-lock.json](skills-lock.json).

| Skill | Project role |
| --- | --- |
| `frontend-design` | Review layout, visual hierarchy, spacing, and EMI’s placement in the interface. |
| `vercel-react-best-practices` | Review React component boundaries, lazy-load EMI, and limit updates during movement and speech. |
| `web-design-guidelines` | Check keyboard access, accessible labels, reduced motion, and responsive behavior. |
| `se-website-audit` | Map release checks and targeted regressions to the current SRS and record evidence. |

See the [earliest recoverable site](docs/naive.md) for the comparison with the current implementation and the [development log](docs/log.md) for documented corrections and their evidence.

## Screenshots

See the [release screenshots](docs/acceptance.md#снимки-опубликованного-сайта) for the verified build. The examples below are earlier development captures.

**Home on desktop**

![English home page with the program introduction, navigation, and EMI beside the code illustration](docs/screenshots/home.jpg)

**Interactive page on desktop**

![IT Challenge next to SE Terminal, showing the Python example and its output](docs/screenshots/interactive.jpg)

**Technologies on mobile**

<img src="docs/screenshots/technologies-mobile.jpg" width="375" alt="Russian Technologies page at a mobile viewport width">

## Live Demo

[Open the public Netlify site](https://webprograming-final.netlify.app/). It supports only Russian and English. To deploy on Netlify, build from the repository root with `npm run build` and publish `dist`, which includes the SPA rewrite. See the [requirements specification](docs/SRS.md) for the expected release behavior.

## AI Usage

OpenAI’s ChatGPT/Codex was used as a development assistant. It helped draft and revise React components, styles, translations, EMI’s SVG and behavior, browser checks, and documentation. The project team supplied requirements and visual references and directed revisions. The deployed application uses local content, bundled examples, and scripted EMI dialogue. It does not call an AI service at runtime.

## Testing

Run `npm run lint` and `npm run build` before publishing. This repository currently uses browser checks alongside lint and build verification.

| Browser check | Expected result |
| --- | --- |
| Routes and responsive layout | Home, Interactive, and Technologies render at desktop and mobile widths. A direct link to an unknown route shows the localized 404. |
| Languages and preferences | Switch between RU and EN. Check that EMI follows the site language. Reload and confirm the language and EMI preferences persist. |
| IT Challenge | Complete all eight questions, confirm the score and explanations appear afterward, and restart. |
| SE Terminal | Run a bundled demo, try an unknown command, recall history, and clear the screen. |
| EMI | Check placement, terminal and quiz reactions, reduced motion, and the hide and automatic-message controls. |
| Contacts | Check required-field validation and confirm the valid form prepares an email draft. |
