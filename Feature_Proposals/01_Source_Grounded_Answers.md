# Proposal 1: Source-grounded answers

## Executive summary
Make each Code0 explanation auditable through repository-relative citations, symbol ranges, and explicit uncertainty. This proposal is a product hypothesis; Code0 baseline capabilities are unverified.

## Problem and users
Developers onboarding to unfamiliar repositories cannot safely act on AI explanations they cannot trace. Primary persona: engineer new to a repository; secondary: maintainer reviewing a suggested change. Current pain hypothesis: manually search each claim and establish whether relevant files were omitted.

## Solution and workflow
User asks a code question → assistant retrieves relevant symbols/files → response presents concise answer with numbered evidence chips → selecting a chip opens the exact source range → user can flag stale/incorrect link or expand rationale. Each answer states indexed scope and timestamp; when evidence is weak, say so and offer search terms.

## Scenarios and benefits
A newcomer asks how owner details are loaded; the answer links controller, repository and entity sources. A reviewer asks what validates pet input; links validator and controller tests. Expected benefits: faster verification, fewer unsupported conclusions, better trust.

## Technical considerations and dependencies
Needs stable URI/range mapping, retrieval provenance, index freshness metadata and VS Code navigation integration. Parser symbols improve precision; text fallback should mark lower confidence. Do not present generated summaries as source truth.

## Risks and mitigations
Stale ranges: resolve symbol at click time and show stale state. Retrieval misses: show scope and allow user to add files. Overconfidence: confidence thresholds, explicit unknowns. Sensitive code exposure: align with documented product data handling and expose policy controls.

## Metrics and priority
Citation open rate, answer correction rate, verified-answer task completion time, unsupported-claim rate. Priority: highest; foundational trust and enables evaluation of other features. Feasibility medium, engineering complexity medium-high.
