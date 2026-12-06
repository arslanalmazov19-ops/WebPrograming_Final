# SRS review working sheet

**Status:** Author self-check only. The independent AI session, peer review and team decisions have not taken place. The items below are proposed decisions, not fabricated external review comments. Update this file after both reviews with 5–10 real comments and decisions. Include rejected comments and the reasons for rejecting them.

## Author self-check and proposed decisions

Checked the draft against the assignment’s five questions: clarity, observability, scope consistency, priority and feasibility for two people in three weeks. The priorities are proposed. There are 16 FRs and 7 Musts, with a Given/When/Then scenario for each Must. Verified external content, official curriculum approval and release hosting are dependencies, not assumed deliverables.

| # | Comment | Proposed decision | Why |
| --- | --- | --- | --- |
| 1 | A link may work only after opening Home. | Keep FR-07 as Must and test three direct links after deployment. | Netlify currently returns a hosting 404 on direct entry to those three paths. |
| 2 | “Support three languages” does not specify what a test should check. | Specify the three options, translated heading and persistence in FR-03; check missing translation keys separately. | The acceptance test distinguishes switching a label from switching the actual interface. |
| 3 | “Contact form sends a message” would conflict with a static site that only prepares email. | Describe draft preparation, validation and no server-side storage in FR-08. | It matches the documented behavior and avoids promising a backend. |
| 4 | An interactive terminal could be mistaken for a real shell. | Limit FR-06 to bundled commands and output, with arbitrary execution out of scope. | A preset demo is testable and does not require a code runner. |
| 5 | Requiring published profiles or news would depend on information not yet approved. | Require honest empty states, and treat approved records as a publication dependency. | Fake profiles or news would mislead visitors; waiting for content should not block the base site. |
| 6 | The speed target needs a repeatable measurement. | Use three cold mobile Lighthouse runs and record the median LCP. | It gives the team a way to test the proposed target without claiming it already passes. |
| 7 | Potential expansion into online applications or user accounts. | Propose rejecting this expansion for the first release. | It adds data handling, authentication and backend work that the public information site does not need. |

## Required review evidence to add

1. Open a new AI session, use the lesson’s review prompt, provide this v1 and request findings only. Record the actual findings and team decisions; do not give that session editing rights.
2. Review another team’s SRS with the same checklist. Record the actual GitHub Issue links, one issue per problem. For incoming issues, add replies and link the fix commit or explain disagreements.
3. Replace provisional rows as needed so the final 5–10 rows describe real comments, team decisions and reasoning, with source links.
4. Keep the team interview in `docs/srs-interview.md`; use the assignment’s v1 and v2 commit messages. Submit the repository link only after required evidence is present.
