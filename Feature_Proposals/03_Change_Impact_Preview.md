# Proposal 3: Change impact preview

## Executive summary
Before a code change, show a reviewable map of likely dependents and relevant tests, with evidence and coverage caveats.

## Problem and users
Maintainers cannot readily see the blast radius of editing a symbol across layers. Persona: engineer changing shared model/API; pain hypothesis: hidden consumers and missed tests cause regressions.

## Solution and workflow
Select symbol or changed files → Code0 builds direct references/import relationships → panel groups callers, routes, templates, persistence and tests → each edge opens source → user filters direct/transitive paths → exports checklist or attaches it to a task. Mark dynamic/reflection links as uncertain and show languages/files not analyzed.

## Scenarios and benefits
Changing `Pet` fields reveals controllers, owner templates, SQL and tests. Renaming a repository method shows direct callers. Expected benefit: safer review and focused regression testing.

## Technical considerations and dependencies
Needs language server/index graph, diff integration, edge provenance, incremental updates and limits for huge graphs. Static analysis cannot reliably infer reflection/runtime wiring; confidence and scope are mandatory.

## Risks and mitigations
Graph overload: default direct dependents and progressive expansion. False negatives: label coverage, include search fallback. Slow indexing: async updates and cancellation. Misplaced confidence: no “safe” guarantee; call it candidate impact.

## Metrics and priority
Impact panel use, relevant test discovery, missed-dependency reports, change-review time, false-positive rate. Priority high for maintainers; high technical complexity.
