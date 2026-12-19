# Code0 usage reflection — five screenshot observations

Five screenshots document visible Code0 Git Tree, Chat, Functions and Graph states. They are static captures, not a full session recording.

- **Git Tree:** local/origin branches and commit history visible. It is not the Code0 Graph tab.
- **Chat tools:** PowerShell and `rg` execution cards and search output are visible. The start of the conversation is hidden; the screenshot does not show a complete final answer.
- **Functions:** “6 FEATURES · SPRING” and Java source nodes including `OwnerController.java`, `OwnerRepository.java`, `Owner.java`, and related classes appear with edges and an imports/inferred legend. Relationship correctness has not been comprehensively audited.
- **Graph:** The Graph tab is selected and shows Modules/Files controls, grouping, repository selector, filters and graph. Status text reports 23 nodes, 42 edges, three unconnected hidden, five internal to a single node (not drawn), and no service-to-service edges found. Repositories appear as separate clusters. These are direct visible labels, not independently verified graph metrics.
- **Chat architecture output:** A visible partial response titled “Repository Architecture and Workflow Analysis” describes a Browser → Spring MVC controller → Spring Data repository → JPA/Hibernate → databases path and Thymeleaf templates, with controller/repository details and paths. It demonstrates that architecture explanation text was displayed. Because the beginning is hidden (2,925 prior entries) and the view is partial, it does not prove completeness or correctness.

## Independently verified versus observed
PetClinic source structure is independently covered by `Research/Spring_PetClinic_Exploration.md`. The screenshots themselves establish only what was displayed. Claims in Code0 output require source-level verification before being treated as findings. No measured productivity impact or controlled usability observation was collected.

## Reflection and next steps
The distinct history, chat/tool, Functions and Graph surfaces make repository exploration workflows visible. The graph's coverage caveats and inferred relationships indicate why provenance and verification matter. Complete the visible Chat claim audit and capture full response/version details where possible. Proposed product recommendations remain hypotheses, separate from observed current functionality.
