# Software Requirements Specification: Software Engineering at Engineering College

**Project:** WebPrograming_Final  
**Revision:** v1 working draft, 6 December 2026  
**Basis:** [Live Netlify site](https://webprograming-final.netlify.app/), [project repository](https://github.com/arslanalmazov19-ops/WebPrograming_Final) and the [OCS assignment](https://ocs.college.edu.kg/mod/assign/view.php?id=9375).  
**Review status:** Team confirmation, independent AI review and peer review pending. “To clarify” denotes an unconfirmed team decision. “Must” describes required behavior, not a claim that it is already deployed.

## 1. Goal and audience

The public site helps visitors understand what the Software Engineering program teaches, explore career and student work examples, and find the official college contact channels. It also gives prospective students a short way to try programming concepts without setting up software.

The primary visitor is a prospective student. Parents or guardians can use curriculum and admissions information; current students can browse projects, achievements and news. These additional audience priorities are to clarify with the team. An authorized project maintainer prepares and publishes approved content through repository changes; this is not a signed-in website role.

## 2. User stories

- **US-01:** As a prospective student, I want to read an overview of the program, so that I can tell whether it matches my interests.
- **US-02:** As a prospective student, I want to switch between curriculum stages, so that I can see how the topics progress.
- **US-03:** As a parent, I want to find the college’s official contact details, so that I can ask about admission without submitting personal data to the site.
- **US-04:** As a Kyrgyz-speaking visitor, I want to switch the interface to Kyrgyz, so that I can read the navigation and main content in my language.
- **US-05:** As a prospective student, I want to take a short quiz and review my answers, so that I can identify topics to practise.
- **US-06:** As a beginner, I want to see the output of a preset program, so that I can explore code without installing a compiler.
- **US-07:** As a current student, I want to see published student work and news, so that I can follow what the program is doing.
- **US-08:** As a visitor sensitive to animation, I want to hide EMI, so that I can use the site without the animated character.
- **US-09:** As a visitor with a shared link, I want to open a specific internal page directly, so that I do not have to find it through the home page.

## 3. Functional requirements

MoSCoW: **Must** = release requirement; **Should** = important if time permits; **Could** = optional; **Won't** = excluded from this release. There are **7 Must requirements out of 16**.

### Must requirements and acceptance criteria

**FR-01 [Must] — Program navigation (US-01).** The home page shall link to the program overview, curriculum, interactive page and contacts. The program overview shall describe the SE program and expected graduate skills.  
**Acceptance:** Given the home page is open, when I select **About the Program**, then the program overview heading and graduate-skills content are visible.

**FR-02 [Must] — Curriculum stages (US-02).** The curriculum page shall display three stages and present the selected stage’s learning topics and milestones.  
**Acceptance:** Given the curriculum is showing the first stage, when I select Year 2, then the Year 2 topics replace the Year 1 topics and Year 2 is indicated as selected.

**FR-03 [Must] — Language switching (US-04).** The language control shall offer KG, RU and EN, update navigation and translated headings without leaving the current route, and retain the choice on refresh.  
**Acceptance:** Given the English home page is open, when I choose KG, then the home heading and navigation appear in Kyrgyz. Given KG is selected on the home page, when I refresh, then the heading remains in Kyrgyz.

**FR-04 [Must] — Admissions contact (US-03).** The home page shall provide an admissions link to the contact page, which shall display the college’s official contact information. It shall not begin an online admission application.  
**Acceptance:** Given the home page is open, when I select **Learn About Admissions**, then the contact page displays an official email link and no application submission form.

**FR-05 [Must] — Quiz (US-05).** IT Challenge shall present eight multiple-choice questions, show progress, and report a score with answer explanations after completion.  
**Acceptance:** Given the first question has no answer selected, when I try to advance, then the quiz stays on question 1. Given answers to the first seven questions are recorded and an option is selected on question 8, when I finish the quiz, then the score out of 8 is shown and I can open the answer review.

**FR-06 [Must] — Terminal examples (US-06).** SE Terminal shall display bundled code and output for Java, Python and JavaScript example commands. It shall not execute visitor-provided code.  
**Acceptance:** Given the SE Terminal is open, when I select **run python**, then the terminal displays the preset Python example and its output.

**FR-07 [Must] — Direct links (US-09).** Public routes shall load the intended page on direct navigation or refresh, not the hosting provider’s error page.  
**Acceptance:** Given a fresh browser tab, when I open the published URL ending in `/interactive`, then the Interactive heading and IT Challenge are visible. Given the Curriculum page is open, when I refresh it, then the Curriculum page reloads rather than showing a hosting error.  
**Observed gap:** On 6 December, Netlify showed “Page not found” when `/interactive`, `/curriculum` and `/contacts` were opened directly, while in-site navigation reached those pages. Fix and retest on the intended release host.

### Remaining requirements

| ID and priority | Requirement |
| --- | --- |
| FR-08 [Should] | Show the contact form with name, email and message. After valid input, prepare a draft in the visitor’s email client; do not send or store it on the site. If a required field is empty or the email is invalid, show a field error and do not open a draft. |
| FR-09 [Should] | Group technologies by subject and present the selected technology’s short description. |
| FR-10 [Should] | Show available categories for published student projects. Applying a category filter shall display matching records or an empty-state message. |
| FR-11 [Should] | List published news and allow a visitor to open an individual published article. If none is published, show an explicit empty state. |
| FR-12 [Should] | Show teacher profiles and student achievements only when verified records exist. An empty collection shall display a localised message instead of invented profiles or achievements. |
| FR-13 [Should] | The site shall expose EMI visibility and motion preferences. Hiding EMI shall not hide or disable other controls. |
| FR-14 [Could] | The career page may include verified role, partner and internship examples; do not publish unverified partner or internship claims. |
| FR-15 [Could] | The quiz may provide a restart control that clears the previous attempt and returns to question 1. |
| FR-16 [Won't] | This release will not add website accounts, online application submission, quiz leaderboards or a content administration panel. |

## 4. Non-functional requirements

| Area | Proposed, testable requirement |
| --- | --- |
| Speed | On the released home page, target median Largest Contentful Paint of at most 2.5 seconds across three cold mobile Lighthouse runs using default mobile throttling. Record the result and reconsider only with the team if hosting or asset constraints prevent it. |
| Mobile | At 360 px and 768 px viewport widths, verify Home, Curriculum, Interactive and Contact have no page-level horizontal scrolling and that primary controls remain usable. A code region may scroll internally. |
| Languages | Test KG (`ky`), RU and EN on the four primary routes. Check navigation, headings, form feedback and empty states for untranslated keys. The active document language must match the selected locale. |
| Accessibility | Using only a keyboard, reach the main navigation, language switcher, quiz controls and contact form with visible focus; verify each field has a label. Honour reduced-motion preferences and allow users to hide EMI. Target WCAG 2.2 AA for the documented interactions; do not claim conformance without an audit. |
| Privacy | The site shall not retain contact-form text or send it from a server. Do not publish personal records or identifiable photographs without approval. |

## 5. Sitemap

| Route | Content and purpose |
| --- | --- |
| `/` | Program introduction, admissions link, highlights, content previews and links to Interactive and Curriculum. |
| `/about` | Program description, benefits and expected graduate skills. |
| `/curriculum` | Three-stage interactive learning roadmap. |
| `/technologies` | Languages, development frameworks and tools by subject. |
| `/teachers` | Published instructor profiles or an empty state. |
| `/career` | Example career roles and verified opportunities when available. |
| `/projects` | Student projects by category and published achievements. |
| `/news` and `/news/:id` | News listing and individual published stories. |
| `/contacts` | Official contact information, location, FAQ and email draft form. |
| `/interactive` | IT Challenge and preset SE Terminal examples. |
| Unknown path | Localised not-found screen with a way back to Home. |

## 6. Data and content

- Base the program overview, curriculum and admissions information on college-approved material. The roadmap is illustrative until the team confirms the official curriculum source and an approver.
- Store translated interface strings in the project’s locale files and content records in its data modules. See the [content guide](https://github.com/arslanalmazov19-ops/WebPrograming_Final/blob/main/docs/content-guide.md) for record placement and image metadata.
- Publish teacher and student profiles, photographs, projects, achievements and news only after checking source, permission and accuracy. Keep unavailable records unpublished and show the applicable empty state. Do not invent names, dates, images or news to fill gaps.
- Use the official college contact details for admissions. The visitor’s email client, not the website, handles final sending.
- To clarify: who approves copy, photos and translations; where the final records will come from; and which host the team will treat as the release.

## 7. Out of scope

No student accounts, grades or OCS integration; no online admissions form, payments, administration panel, database-backed CMS or server-side email; no arbitrary code execution, live AI chat, or quiz leaderboard. Placeholder pages for unavailable content are in scope, but creating unverified content is not.
