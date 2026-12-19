# Complete PRD: Source-grounded answers

**Status:** Proposed; dependent on validation of Code0 platform and retrieval architecture. **Owner:** Product. **Audience:** Product, design, engineering, QA.

## 1. Overview and summary
Add verifiable source citations to repository Q&A so users can inspect the evidence behind every material code claim. Improve trust and task completion for developers working in unfamiliar repositories.

## 2. Background and problem
Code explanations are costly to validate when they omit precise evidence. PetClinic illustrates cross-file tasks: a request handler, repository, entity, template and test can all contribute to one workflow. This is a case-study observation, not evidence of Code0 current behavior.

## 3. Objectives and non-goals
Objectives: (O1) enable source verification from each answer; (O2) communicate retrieval coverage/freshness; (O3) reduce unsupported confident claims. Non-goals: guarantee semantic correctness; replace IDE search; auto-edit code; provide exhaustive architecture diagrams.

## 4. Personas
New repository contributor verifying unfamiliar behavior; maintainer checking a cross-file answer; reviewer assessing source scope.

## 5. User stories
As a newcomer, I want cited source locations so I can learn implementation. As a maintainer, I want to see what files informed an answer so I can spot omissions. As a user, I want uncertainty disclosed when evidence is incomplete.

## 6. Functional requirements
FR1 Every repository-specific response with code claims includes at least one resolvable citation or an explicit “no source evidence found” state. FR2 Citation includes relative path and line/range or symbol. FR3 Selecting citation opens file at location. FR4 Deleted/moved locations show a stale state and best-effort symbol search. FR5 Answer view states index timestamp and scope summary. FR6 User can expand evidence excerpt and retrieval rationale. FR7 User can report incorrect/missing evidence. FR8 Empty, loading and failure states offer retry or manual search. FR9 Citations remain attached when answer is copied. FR10 No claim of exhaustive coverage is displayed unless indexing reports complete supported-file coverage.

## 7. Non-functional requirements
NFR1 Citation resolution p95 ≤1.5 sec after selection on a warm workspace (target; measure on reference hardware). NFR2 UI remains responsive; retrieval work is cancellable. NFR3 User can identify source and scope without scrolling more than one panel viewport. NFR4 No source text is transmitted beyond existing product policy; implementation must conform to published privacy commitments. NFR5 Instrumentation excludes source contents and prompts unless separately consented. NFR6 Accessible keyboard navigation and screen-reader labels for citations/status.

## 8. Journey and workflow
Ask question → retrieval begins → loading state exposes cancel → response and cited files appear → user opens evidence → confirms or reports gap → optional broaden search. Mermaid workflow in `Diagrams/02_Proposed_Developer_Workflow.mmd`.

## 9. Acceptance criteria
- Given indexed source and a repository question, when an answer is returned, then every material repository claim has a citation or is marked unverified.
- Given a citation, when activated, then the editor opens the referenced file/range; if unavailable, a stale explanation and search fallback appear.
- Given incomplete indexing, when answer renders, then scope and exclusions are visible.
- Given zero relevant matches, when retrieval completes, then no fabricated citation is shown and a useful recovery action appears.
- Given cancellation, when user cancels, then pending work stops and no partial answer is presented as complete.
- Given keyboard-only use, when navigating citations, then focus order and activation work without pointer.

## 10. Edge cases and error handling
Unsaved buffers; generated/vendor files; deleted/renamed files; duplicate symbol names; binary/unsupported files; symlinked workspaces; stale index; very large citation sets; partial parser failure; no network; permission denied. Preserve current answer if evidence lookup fails, label affected references, and provide local search fallback.

## 11. Technical considerations and dependencies
Citation schema: workspace URI, relative path, symbol ID, start/end range, index revision, retrieval method and confidence. Resolve against open editor/workspace at activation. Maintain a clear boundary between retrieved evidence and model-generated interpretation. Dependencies: repository index, language servers/parsers, VS Code navigation API, privacy/security review, design system.

## 12. Milestones
M1 discovery: confirm current Code0 stack and baseline; M2 prototype citations for one language; M3 multi-file beta with scope/status; M4 usability and performance evaluation; M5 staged release and monitoring. Exit criteria per milestone: source resolution, acceptance tests, privacy review, accessibility review.

## 13. Success metrics
Primary: share of repository answers with valid citations; citation resolution success ≥98%; task-study verification time decreases ≥20% versus uncited baseline. Guardrails: user-reported misleading citation <2% of rated cited answers; p95 warm citation open ≤1.5 sec; no increase in answer abandonment >5 percentage points. Establish baselines before rollout; targets are proposed.

## 14. Risks and mitigations
Retrieval mismatch: show excerpts and scope. Parser gaps: label language coverage and allow search fallback. Citation creates false trust: distinguish evidence from inference. Performance: incremental indexing and cancellation. Privacy: data minimization and policy review.

## 15. Release strategy
Internal prototype → opt-in beta on supported languages → staged rollout by workspace cohort → general availability only after guardrails pass. Rollback flag disables citations gracefully while retaining existing answer flow. Collect feedback without source content.

## 16. Future enhancements
Multi-repository citations, test/runtime trace evidence, citation bundles for PR reviews, team-curated architecture notes.
## Diagrams

Proposed workflow, journey, architecture, data flow and citation failure-state diagrams are available as rendered images in `Diagrams/Rendered/`. These illustrate the PRD proposal and are not observed Code0 behavior.

![Proposed source-grounded answer workflow](../Diagrams/Rendered/02_Proposed_Developer_Workflow.png)
![Proposed citation data flow](../Diagrams/Rendered/05_Proposed_Data_Flow.png)

## Diagram limitation
The images linked below are manually composed conceptual sketches, not faithful Mermaid renders. They may omit or alter Mermaid branches, sequence messages, labels or edge direction. The `.mmd` sources are authoritative. Do not use these PNGs to assert exact workflow semantics.

## Diagram rendering note
The linked images are conceptual manual sketches, not faithful Mermaid renders. Their edges, branch labels, section labels or sequence messages may differ from the `.mmd` source. The Mermaid source files are authoritative; consult `Diagrams/Diagram_Validation_Report.md` before interpreting the images.
