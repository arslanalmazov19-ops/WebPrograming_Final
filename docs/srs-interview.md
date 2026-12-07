# SRS interview: questions and evidence

The agent asked the ten questions below before preparing v1. The user asked the agent to examine the deployed site and infer answers where possible, then supplied the Netlify URL. The notes are observations or proposals, not responses attributed to the team. “To clarify” items require team confirmation. Keep this record alongside the team’s actual answers or an export of the chat.

**Evidence:** [Netlify](https://webprograming-final.netlify.app/), [GitHub repository](https://github.com/arslanalmazov19-ops/WebPrograming_Final), and its [content guide](https://github.com/arslanalmazov19-ops/WebPrograming_Final/blob/main/docs/content-guide.md). Site inspected on 6 December 2026.

| # | Original question, translated or condensed | Evidence-based answer or team decision needed |
| --- | --- | --- |
| 1 | Is the site called “Software Engineering — Engineering College”? | Yes as an observed name: the tab and project README identify Software Engineering at Engineering College. |
| 2 | Are applicants and parents the main users, with current students secondary? | Proposed. The admissions CTA supports applicants as a main audience. Team ranking and parents’ role: to clarify. |
| 3 | Is the main goal to introduce the SE program, its curriculum and career paths? | Supported by the home page, curriculum and career navigation. Whether any goal takes precedence: to clarify. |
| 4 | Will the site provide admissions information and contacts rather than receive applications? | Observed: the admissions CTA points to Contacts. No application workflow was observed. Keep applications out of this release unless the team says otherwise. |
| 5 | Should the contact form open an email draft rather than send it? | The visible action says “Prepare Email”; the README documents a draft in the visitor’s email client. No email was created or sent during inspection. |
| 6 | Which languages are required across the main sections? | The available language options switched the home heading during the inspection. The current project scope is Russian and English. Full translation completeness across routes: to clarify and test. |
| 7 | Are the curriculum, eight-question quiz and terminal mandatory in the demo? | All three exist on the site. They are proposed as features to prioritise; what the team must present at the defence: to clarify. |
| 8 | Should EMI be optional and avoid obstructing navigation? | EMI is visible. Preferences are documented in the repository. The SRS proposes optional visibility and reduced motion. Team priority: to clarify. |
| 9 | Should missing photos, profiles, student projects and news be replaced by honest empty states? | Supported by the home page’s missing photos, unpublished projects and unpublished news, and by the content guide. Approver and content sources: to clarify. |
| 10 | Does this release include accounts, administration or a database? | The documented product is a public, client-side site. Exclusion is proposed; team release boundaries: to clarify. |

**Additional evidence:** Direct entry to three internal paths on Netlify returned a hosting 404. Those paths are still requirements; this is an implementation gap, not a reason to remove them.
