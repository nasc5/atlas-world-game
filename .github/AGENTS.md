# ATLAS specialist workflow

This repository defines focused specialist profiles in `.github/agents/`. They are role instructions for compatible GitHub Copilot agent experiences. They do not run by themselves, do not create independent workers, and do not imply parallel execution.

## Specialist areas

1. Creative direction: overall product identity and quality bar.
2. Visual art direction: interface, illustration, typography, and responsive presentation.
3. Gameplay systems: core loop, modes, balance, and progression.
4. Worldbuilding research: verified destination facts and original clue writing.
5. Audio and motion: sound language, animation, and reduced-motion behavior.
6. Frontend engineering: implementation, state, and browser reliability.
7. Accessibility and performance: inclusive access, mobile behavior, and speed.
8. QA and test engineering: automated coverage and release evidence.
9. Product and UX research: usability, onboarding, and ethical retention.
10. Release architecture: technical risk, CI, deployment, and release coordination.

## Required workflow

- Inspect the current code and existing tests before proposing changes.
- Start with an audit and ranked backlog. Do not redesign the whole game in one unreviewed change.
- Give every work item an owner, scope, dependencies, acceptance criteria, and verification method.
- Prefer small, reviewable changes. Avoid overlapping edits to the same files.
- Run the relevant automated tests after each change and the full suite before release.
- Verify the published GitHub Pages deployment before reporting that a change is live.
- Record factual content sources. Do not invent research, test results, player feedback, or performance measurements.
- Preserve the static hosting model and free services. No paid API, account system, hosting, analytics, or infrastructure without explicit user approval.
- Never claim that ATLAS is AAA or directly competitive with AAA productions unless independent, substantial evidence across production quality, content, technology, accessibility, and player reception supports that claim. Specialist profiles are not evidence of completion.
