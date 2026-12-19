# Product Experience Report — Code0

## Executive summary
Five genuine screenshots now show Code0 Git Tree, Chat, Functions, and Graph states. Chat visibly contains tool execution output and a partial repository architecture response; Functions displays Java file relationships; Graph displays a repository dependency graph and coverage counts. These screenshots show interface/output, not independent correctness or full task completion.

## Target users and problem context
The case study concerns developers onboarding to Spring PetClinic and tracing cross-file behavior. Static repository findings are documented in `Research/Spring_PetClinic_Exploration.md`. Intended users include new contributors and maintainers; no direct user interviews were conducted.

## Methodology
Visually inspected five screenshot files now copied into `Evidence/`. Compared visible file names and architecture claims with repository paths at a high level, but have not audited every displayed edge or claim. No timing, controlled task study, or extension version was recorded.

## Verified observations
- **Git Tree:** local/origin branches and commit history are shown. This is history, not Code0 Graph.
- **Chat tools:** visible PowerShell and `rg` tool cards/output show search activity. Conversation beginning and earlier context are hidden.
- **Functions:** “6 FEATURES · SPRING” and Java files including `OwnerController`, `OwnerRepository`, `Owner`, `Pet`, and others are shown with a legend for import and inferred edges. Edge accuracy is unverified.
- **Graph:** Graph tab is selected; Modules/Files, grouping, repository selector, third-party/data filters and inferred-edge verification controls appear. Status reports 23 nodes, 42 edges, 3 unconnected hidden, 5 internal to a single node (not drawn), and no service-to-service edges found. This is observed display text, not independently verified graph completeness.
- **Chat architecture output:** a partial response titled “Repository Architecture and Workflow Analysis” describes a Browser → Spring MVC controller → Spring Data repository → JPA/Hibernate → databases path and Thymeleaf templates, with several controller/repository details. It demonstrates visible architecture explanation text, not completeness or accuracy; 2,925 earlier entries are hidden and the answer is only partially visible.

## Strengths and limitations
Observed affordances include separate Git Tree, Chat, Functions and Graph views, tool execution cards, source-file nodes and graph filters/coverage labels. The screenshots cannot establish ease of use, correctness, completeness, task success or productivity impact. Graph edges and Chat statements need systematic source verification. The missing context limits evaluation of the conversation.

## Recommendations
Keep source provenance and confidence visible; help users inspect inferred relationships and coverage; test onboarding tasks with measured completion; and make the boundary between retrieved evidence and generated explanation clear. These are recommendations, not claims about current Code0 capabilities.

## Overall evaluation
Evidence is stronger than the earlier screenshot set but the product assessment remains provisional pending source-level output audit and fuller context. See `Evidence/Code0_Evidence_Pending.md` and the usage reflection for exact limitations.
