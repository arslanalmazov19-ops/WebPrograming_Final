# Review decisions: SRS v1 to v2

**Baseline:** `81eb722` (`SRS v1`).  
**Review evidence:** Independent AI review provided by the project owner in chat on 6 December 2026. The entries below group all 12 findings into nine decisions. The changes are requirements and test definitions, not a claim that the website was fixed or that QA passed. No peer-review comments or GitHub Issues are claimed.

| # | Review comment | What changed in v2 | Why |
| --- | --- | --- | --- |
| 1 | FR-01 tests only the program overview. FR-04 leaves official contacts undefined. | Added a four-link test matrix. Defined the college email as the admissions minimum, with verification against an approved source. Did not require a phone or address without team confirmation. | Checks all required navigation without inventing contact details or enlarging the release scope. |
| 2 | FR-02 can pass without the third stage, visible milestones or an approved source. | Added one test per stage, including the selected state, topics and milestones. Kept approval of official claims open rather than asserting it happened. | The engineering check is possible now; sign-off on published claims is a separate dependency. |
| 3 | FR-03 exercises only one direction on Home and does not clarify interaction with §4. | Added a four-route matrix for headings, navigation, route preservation, document language and persistence. Optional feedback and empty states are checked if the features ship. The current SRS applies the matrix to RU and EN. | Ensures switching is real and does not quietly make optional features mandatory. |
| 4 | FR-05 can pass with a wrong score or missing explanations; blank input is tested only at the start. | Defined the Question N of 8 indicator, no-answer behavior on any question, and a known-answer 6/8 test with per-question explanations. | Provides independent expected results rather than checking that some score appears. |
| 5 | FR-06 checks only Python and omits unsupported commands. | Defined three command checks against the bundled source/output references and an unsupported-input case. | Covers the separate examples without claiming to execute visitor code. |
| 6 | FR-07 leaves out Contacts and other routes; host is unconfirmed. | Required direct entry and refresh on all released routes, a published article when in scope, and an application-level 404. Kept the Netlify failure and launch-host choice explicit. | A working menu cannot mask a broken shared link. |
| 7 | FR-08 does not define required fields, the draft or fallback, and FR-10 misses initial empty data. | Specified form fields, draft routing, errors and visible email fallback; labelled the form optional in the sitemap. Distinguished no projects published from no results after filtering. | Establishes visible outcomes for two common failure paths without adding a backend. |
| 8 | FR-13 and FR-14 conflict with accessibility and sitemap expectations. | Kept manual EMI hiding at Should but required system reduced motion; defined the career overview as the minimum and examples as optional. | Aligns scope across sections without reducing system accessibility to an optional preference. |
| 9 | The three-week plan lacks implementation evidence, completion estimates and dependency owners. | Added an evidence and estimate table for all Musts, with explicit approvals and host selection to assign. Did not claim feasibility or confirmed delivery dates. | Estimates help the team decide what fits, but browser observations do not prove production acceptance. |

Still to clarify with the team: approval of curriculum and published content, confirmation of the official email, launch host, and ownership of the release checks.

## Project owner decisions — 13 December 2026

Source: the project owner's written instructions for the SRS alignment task. The decisions below apply from this date. The v1-to-v2 review above and the original [interview record](srs-interview.md) preserve the evidence available at the time.

| Requirement | Confirmed decision | Evidence and follow-up |
| --- | --- | --- |
| FR-02 | Year 1 is general education. The website should show Software Engineering Years 2 and 3. | Matches the existing [curriculum data](../src/data/curriculum.js) and the [content team's decision](content-plan.md#согласовано-с-разработчиком-сайта). SRS v3 covers both stages and retains comparison with the reference topics and milestones. |
| FR-04 | The owner verified the contact details currently shown on `/contacts` and confirmed they are correct. | The confirmation covers the existing email, phone and address displayed from [contact data](../src/data/contacts.js) and the RU/EN catalogs. It is owner-provided evidence. An independently verified college-approved reference for the email was not supplied with this decision. That check remains unverified. |
| FR-09 | The existing eight anchor links from the Technologies header to the matching descriptions are approved. | The criterion now checks the same-page jump and heading focus. [Technology page](../src/pages/Technologies.jsx) · [Header links](../src/components/program/InteractiveHeader.jsx) |
