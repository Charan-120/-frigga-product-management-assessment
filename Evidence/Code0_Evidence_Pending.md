# Code0 evidence inventory

Five supplied screenshots are preserved as named evidence copies and visually inspected.

1. `Code0_Git_Tree_Branches_History.png` — Git Tree selected; local/origin branches and commit history. This is not the Graph tab.
2. `Code0_Chat_Tool_Output.png` — Chat selected, visible PowerShell/rg tool cards and search results. Earlier conversation entries are hidden; no complete answer in this image.
3. `Code0_Functions_Spring_Features.png` — Functions selected; “6 FEATURES · SPRING”, Java file nodes including OwnerController, OwnerRepository and domain/config classes; edge legend distinguishes imports and inferred links. Correctness not fully verified.
4. `Code0_Graph_Dependency_View.png` — actual Graph tab selected. Controls show Modules/Files, grouping, repository selector, third-party/data filters, inferred-edge verification and reset. Graph area reports 23 nodes, 42 edges, 3 unconnected hidden, 5 internal to a single node (not drawn), and no service-to-service edges found, so repositories appear as separate clusters. The screenshot shows blue nodes for one repository and green nodes for `spring-projects/spring-petclinic`, with directional dependency arrows. This is observed UI output, not independent validation of graph accuracy.
5. `Code0_Chat_Architecture_Visible_Output.png` — Chat selected; conversation title “Repository Architecture and Workflow Analysis”; visible answer text describes Browser → Spring MVC controller → Spring Data repository → JPA/Hibernate → H2/MySQL/PostgreSQL and Thymeleaf templates, followed by controller/repository details and source paths. The conversation start is hidden (2,925 earlier entries), and this screenshot captures only a portion of the answer. It supports that architecture explanation text was displayed, not that the full response is correct or complete.

## Remaining verification
- [ ] Record VS Code/Code0 versions and date context, if available.
- [ ] Independently audit specific Graph edges and claims in the visible Chat output against source.
- [ ] Capture full Chat response from start to end if full-response completeness is required.

Do not call Git Tree the Code0 Graph. Distinguish observed interface/output from source-verified facts and proposed improvements.
