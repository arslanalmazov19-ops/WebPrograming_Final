# Software Requirements Specification: Software Engineering at Engineering College

**Project:** WebPrograming_Final  
**Revision:** v3, 13 December 2026, incorporating the project owner's decisions on FR-02, FR-04 and FR-09\
**Basis:** [Live Netlify site](https://webprograming-final.netlify.app/), [project repository](https://github.com/arslanalmazov19-ops/WebPrograming_Final) and the [OCS assignment](https://ocs.college.edu.kg/mod/assign/view.php?id=9375).  
**Review status:** The [review log](srs-review.md) preserves the v1-to-v2 review and records the owner's later decisions. “To clarify” denotes an unconfirmed team decision. “Must” describes required behavior.

## 1. Goal and audience

The public site helps visitors understand what the Software Engineering program teaches, explore career and student work examples, and find the official college contact channels. It also gives prospective students a short way to try programming concepts without setting up software.

The primary visitor is a prospective student. Parents or guardians can use curriculum and admissions information; current students can browse projects, achievements and news. These additional audience priorities are to clarify with the team. An authorized project maintainer prepares and publishes approved content through repository changes; this is not a signed-in website role.

## 2. User stories

- **US-01:** As a prospective student, I want to read an overview of the program, so that I can tell whether it matches my interests.
- **US-02:** As a prospective student, I want to switch between curriculum stages, so that I can see how the topics progress.
- **US-03:** As a parent, I want to find the college’s official contact details, so that I can ask about admission without submitting personal data to the site.
- **US-04:** As a visitor, I want to switch between Russian and English so I can read navigation and content in my preferred language.
- **US-05:** As a prospective student, I want to take a short quiz and review my answers, so that I can identify topics to practise.
- **US-06:** As a beginner, I want to see the output of a preset program, so that I can explore code without installing a compiler.
- **US-07:** As a current student, I want to see published student work and news, so that I can follow what the program is doing.
- **US-08:** As a visitor sensitive to animation, I want to hide EMI, so that I can use the site without the animated character.
- **US-09:** As a visitor with a shared link, I want to open a specific internal page directly, so that I do not have to find it through the home page.

## 3. Functional requirements

MoSCoW: **Must** = release requirement; **Should** = important if time permits; **Could** = optional; **Won't** = excluded from this release. There are **7 Must requirements out of 16**.

### Must requirements and acceptance criteria

**FR-01 [Must] — Program navigation (US-01).** The home page shall link to the program overview, curriculum, interactive page and contacts. The program overview shall describe the SE program and expected graduate skills.  
**Acceptance:** Given Home is open, when I activate any entry in this test set, then I see its destination and the corresponding page heading: About the Program → `/about` (program overview and graduate skills), Curriculum → `/curriculum`, Interactive → `/interactive`, Contact → `/contacts`. Run once for each entry.

**FR-02 [Must] — Curriculum stages (US-02).** The curriculum page shall display the two Software Engineering stages, Year 2 and Year 3, and present the selected stage’s learning topics and milestones. Year 1 is general education and falls outside the program-specific roadmap.

**Acceptance:** Given one of the two stages is selected, when I select the other stage, then that year is marked selected and the visible topics and milestones match its reference dataset. Run once for each year in the roadmap. Verify that the controls offer exactly Year 2 and Year 3 and that the page contains no Year 1 subjects.

**FR-03 [Must] — Language switching (US-04).** The language control shall offer RU and EN, update navigation, translated headings and EMI dialogue without leaving the current route, and retain the choice on refresh. The site shall start in Russian when there is no supported saved selection.

**Acceptance:** Given Home, Curriculum, Interactive or Contact is open, when I select RU or EN, then the route is unchanged, the current navigation labels and page heading use the selected language, and the HTML language is respectively `ru` or `en`. Where EMI is present, her dialogue uses the selected language. Refresh preserves either supported choice. An unsupported saved value is replaced with `ru`. Run the matrix for all four routes and both languages on the release host.

**FR-04 [Must] — Admissions contact (US-03).** The home page shall provide an admissions link to the contact page, which shall display the college’s official contact information. It shall not begin an online admission application.  
**Acceptance:** Given Home is open, when I select **Learn About Admissions**, then `/contacts` opens, displays the college email address as selectable text and a link to that same address, and does not display an application form. Verify the address against a college-approved reference before release. The [decision log](srs-review.md#project-owner-decisions--13-december-2026) records the owner's confirmation of the displayed details and the status of independent institutional evidence. A phone number or address may be published after verification but is not an FR-04 pass criterion.

**FR-05 [Must] — Quiz (US-05).** IT Challenge shall present eight multiple-choice questions, show the current question number out of eight, and report a score with answer explanations after completion.  
**Acceptance:** Given any of the eight questions is shown without an answer selected, when I try to advance or finish, then the action is unavailable and the indicator still reads Question N of 8 for the current item. Given the documented quiz answer key and an attempt with exactly six correct answers, when I finish after selecting an answer to question 8, then the score is 6/8 and the review shows the selected answer, correct answer and a non-empty explanation for each of the eight questions.

**FR-06 [Must] — Terminal examples (US-06).** SE Terminal shall display bundled code and output for Java, Python and JavaScript example commands. It shall not execute visitor-provided code.  
**Acceptance:** Given SE Terminal is open, when I use `run java`, `run python` or `run javascript`, then it displays the matching preset source and expected output from the project's terminal examples. Run once per command and compare both results with the bundled reference. Given the command field contains `unknown-example`, when I run it, then I see an unsupported-command message and no program executes.

**FR-07 [Must] — Direct links (US-09).** Public routes shall load the intended page on direct navigation or refresh, not the hosting provider’s error page.  
**Acceptance:** Given a fresh tab, when I paste each in-scope route URL on the release host, then the intended page appears instead of the provider’s 404. Given that route is open, when I refresh, then the same page reappears. Test every released static route in §5, including `/curriculum`, `/interactive` and `/contacts`, plus an existing published article URL if articles are released. Given a nonexistent route, when I open it directly, then the site's localised not-found screen appears with a link to Home.  
**Observed gap:** On 6 December, Netlify showed “Page not found” when `/interactive`, `/curriculum` and `/contacts` were opened directly, while in-site navigation reached those pages. Fix and retest on the intended release host.

### Remaining requirements

| ID and priority | Requirement |
| --- | --- |
| FR-08 [Should] | Require name, email and message. Valid input shall prepare a draft addressed to the displayed college email and include the visitor’s name, reply address and message; do not send or store it on the site. If a field is empty or the email is invalid, show the field error without opening a draft. Keep the college email visible and selectable as a fallback if no mail app opens. |
| FR-09 [Should] | Group technologies by subject and show their short descriptions. The Technologies header shall provide eight anchor links to the corresponding descriptions on the same page. |
| FR-10 [Should] | If no projects are published, show a “No projects published yet” state on initial load. Otherwise show project categories; a filter with no matches shall display a distinct no-results message and allow the visitor to clear the filter. |
| FR-11 [Should] | List published news and allow a visitor to open an individual published article. If none is published, show an explicit empty state. |
| FR-12 [Should] | Show teacher profiles and student achievements only when verified records exist. An empty collection shall display a localised message instead of invented profiles or achievements. |
| FR-13 [Should] | If EMI preferences are released, let visitors hide EMI independently of other controls and switch off nonessential EMI idle movement. System reduced motion shall suppress nonessential EMI floating and decorative transitions regardless of the site control. |
| FR-14 [Could] | The career page may add verified role examples, partners and internships. Without those optional records, show a general overview of career paths and omit the example lists rather than inventing them. |
| FR-15 [Could] | The quiz may provide a restart control that clears the previous attempt and returns to question 1. |
| FR-16 [Won't] | This release will not add website accounts, online application submission, quiz leaderboards or a content administration panel. |

**FR-09 acceptance:** Given the Technologies page is open, when I activate any of the eight links in the header with a pointer or Enter, then I remain on `/technologies` and focus moves to the matching technology heading beside its existing short description. Run once for each link in RU and EN and verify that the descriptions are grouped by subject.

### Release planning snapshot from v2 — 6 December 2026

The table preserves the provisional estimates and observations from the v2 review. The [retrospective plan](PLAN.md) records the current status and evidence.

| Must | Current evidence | Provisional remaining effort |
| --- | --- | --- |
| FR-01 | Home navigation visible; full route/content matrix not run. | 0.5 person-day |
| FR-02 | Three stage controls observed; official data approval and full fixture test pending. | 0.5–1 person-day after reference available |
| FR-03 | Translated home headings observed during initial review; release-host language and refresh checks pending. | 1–2 person-days |
| FR-04 | Admissions CTA and college email link observed; owner approval pending. | 0.5 person-day after address approval |
| FR-05 | Quiz entry and eight-question indicator observed; score and review tests not run. | 0.5–1 person-day |
| FR-06 | Three shortcut controls observed; reference outputs and unsupported command not verified. | 0.5–1 person-day |
| FR-07 | Netlify direct links failed on three routes; fix and matrix pending. | 1–2 person-days after host choice |

At the start of the three-week window, assign the curriculum approver, email verifier and release host owner. Run the full route and language checks on the selected host before allocating time to optional features. The team must confirm capacity and the external dependencies before committing to the estimate.

## 4. Non-functional requirements

| Area | Proposed, testable requirement |
| --- | --- |
| Speed | On the released home page, target median Largest Contentful Paint of at most 2.5 seconds across three cold mobile Lighthouse runs using default mobile throttling. Record the result and reconsider only with the team if hosting or asset constraints prevent it. |
| Mobile | At 360 px and 768 px viewport widths, verify Home, Curriculum, Interactive and Contact have no page-level horizontal scrolling and that primary controls remain usable. A code region may scroll internally. |
| Languages | Test RU and EN on the four primary routes. Check navigation and headings for FR-03, and check translated form feedback, empty states and EMI dialogue wherever those features are released. The active document language must match the selected locale. |
| Accessibility | Using only a keyboard, reach the main navigation, language switcher, and quiz controls with visible focus; include labelled contact-form controls if released. Honour system reduced motion. The manual EMI hide control follows FR-13’s Should priority. Target WCAG 2.2 AA for the documented interactions; do not claim conformance without an audit. |
| Privacy | The site shall not retain contact-form text or send it from a server. Do not publish personal records or identifiable photographs without approval. |

## 5. Sitemap

| Route | Content and purpose |
| --- | --- |
| `/` | Program introduction, admissions link, highlights, content previews and links to Interactive and Curriculum. |
| `/about` | Program description, benefits and expected graduate skills. |
| `/curriculum` | Interactive roadmap for Software Engineering Years 2 and 3. |
| `/technologies` | Languages, frameworks and tools by subject, with eight header links to the matching descriptions. |
| `/teachers` | Published instructor profiles or an empty state. |
| `/career` | General career overview; verified role and opportunity examples are optional (FR-14). |
| `/projects` | Student projects by category and published achievements. |
| `/news` and `/news/:id` | News listing and individual published stories. |
| `/contacts` | College email; verified location and FAQ when available; optional email draft form (FR-08). |
| `/interactive` | IT Challenge and preset SE Terminal examples. |
| Unknown path | Localised not-found screen with a way back to Home. |

## 6. Data and content

- Base the program overview, curriculum and admissions information on college-approved material. The owner confirmed that the roadmap covers the two program-specific years. Keep the [content team's source record](content-plan.md) with the published curriculum and verify changes to individual topics and milestones against the reference material.
- Store translated interface strings in the project’s locale files and content records in its data modules. See the [content guide](https://github.com/arslanalmazov19-ops/WebPrograming_Final/blob/main/docs/content-guide.md) for record placement and image metadata.
- Publish teacher and student profiles, photographs, projects, achievements and news only after checking source, permission and accuracy. Keep unavailable records unpublished and show the applicable empty state. Do not invent names, dates, images or news to fill gaps.
- Use the official college contact details for admissions. The visitor’s email client, not the website, handles final sending.
- To clarify: who approves copy, photos and translations; where the final records will come from; and which host the team will treat as the release.

## 7. Out of scope

No student accounts, grades or OCS integration; no online admissions form, payments, administration panel, database-backed CMS or server-side email; no arbitrary code execution, live AI chat, or quiz leaderboard. Placeholder pages for unavailable content are in scope, but creating unverified content is not.
