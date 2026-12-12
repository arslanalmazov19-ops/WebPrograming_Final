# AI Skills

The project uses three third-party development skills and one repository-local audit skill. [skills-lock.json](../skills-lock.json) records the third-party sources, pinned commits, and paths.

| Skill | Use in this project |
| --- | --- |
| `frontend-design` | Review the visual hierarchy, responsive layouts, and EMI’s integration into page layouts. |
| `vercel-react-best-practices` | Review component boundaries, lazy loading, and rendering costs. |
| `web-design-guidelines` | Review accessible controls, keyboard interaction, responsive fit, and reduced-motion behavior. |

See the [README](../README.md#ai-usage) for how AI assisted with development and the [Content Guide](content-guide.md) for adding records and images.

## Project skill — se-website-audit

The skill is stored at [`.agents/skills/se-website-audit/SKILL.md`](../.agents/skills/se-website-audit/SKILL.md). It is intended for release checks against the SRS and targeted regression audits of WebPrograming_Final. A documentation-only edit needs a focused review. An unrelated programming explanation falls outside its scope.

It reads the current AGENTS.md, SRS, brand guide, plan, applicable content records and available test evidence. It checks branch status and the diff, maps the scope to FR and acceptance criteria, runs the relevant checks, and reports in Russian by default. Findings identify evidence, reproduction steps, severity and remaining limits. The audit is read-only for tracked project content.

The [regression matrix](../.agents/skills/se-website-audit/references/regression-matrix.md) supports targeted and release audits. It covers site-specific interactions such as touch gestures on the teacher carousel, varying homepage data counts, EMI overlap, image viewing and SRS checks. The skill uses the project's existing commands and available browser tools. It adds no executable helper or project dependency.

The third-party skills address design quality, React practices and interface accessibility. The project skill checks the agreed behavior of this site and records which requirements have actual evidence. It remains in the repository and has no third-party lock entry.

### Discovery and automatic activation checks — 13 December 2026

The bundled `quick_validate.py` validator returned “Skill is valid!”. In Codex CLI `0.177.0-alpha.2.1`, the local `skills/list` request returned `se-website-audit` with scope `repo`, `enabled: true` and the repository path shown above. The discovery probe started zero model turns. [Codex skill discovery](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills)

The automatic approval reviewer blocked the four fresh model sessions before execution because access to the repository could transmit project content to an external service. The following prompts were prepared without a named skill invocation. Automatic activation remains unverified.

| Case | Exact prompt | Expected behavior | Observed behavior and evidence | Result |
| --- | --- | --- | --- | --- |
| Release check | Audit WebPrograming_Final against the current SRS before release. | Select the project skill for a release audit. | The fresh session was not started. The automatic approval review rejected the model-session run. | NOT VERIFIED |
| Teacher carousel | Run a mobile regression audit after changing the teacher carousel. | Select the project skill for a targeted carousel audit. | The fresh session was not started. The automatic approval review rejected the model-session run. | NOT VERIFIED |
| Homepage changes | Check whether recent homepage changes introduced accessibility, layout, localization, or content regressions. | Select the project skill for a targeted homepage audit. | The fresh session was not started. The automatic approval review rejected the model-session run. | NOT VERIFIED |
| Unrelated Java question | Explain the difference between a Java class and an interface. | Answer the programming question without selecting the project skill. | The fresh session was not started. The automatic approval review rejected the model-session run. | NOT VERIFIED |
