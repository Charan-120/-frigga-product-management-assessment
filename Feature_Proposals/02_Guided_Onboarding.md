# Proposal 2: Guided repository onboarding

## Executive summary
Offer a persistent, evidence-linked learning path that helps a developer build a useful mental model and complete a first safe change.

## Problem and users
New contributors face disconnected docs and code. Persona: engineer assigned to an unfamiliar service; pain hypothesis: unclear reading order, local setup, ownership, and test path.

## Solution and workflow
Select “New to this repo” → Code0 checks available docs/build files and asks experience/goal → proposes a short sequence (application entry, domain map, one workflow, test/build) → each step links to source and can be marked understood → user selects a starter change → checklist links likely implementation and tests → progress is saved locally and can be reset.

## Scenarios and benefits
A Java developer explores PetClinic owner registration from controller through template and tests. A maintainer creates a team-specific path from checked-in documentation. Expected benefit: reduced orientation time and fewer setup dead ends.

## Technical considerations and dependencies
Requires file discovery, language/build detection, citations, editable task templates and local progress state. Must not claim setup success without executing commands; user controls any command execution.

## Risks and mitigations
Wrong reading order: editable suggestions with rationale. Repetition across repos: reusable templates. Stale docs: show source dates and links. Privacy: local storage by default, clear export controls.

## Metrics and priority
Median time to complete first task, step abandonment, source-link engagement, onboarding confidence pre/post. Priority high; medium complexity and broad developer reach.
