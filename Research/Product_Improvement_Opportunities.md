# Improvement opportunities

Prioritization uses RICE-like scoring: Reach (1–5) × Impact (1–5) × Confidence (1–5) ÷ Effort (1–5); scores are directional hypotheses because Code0 baseline telemetry and user research are absent. Complexity is effort proxy. High = score ≥12; Medium = 7–11; Low <7.

| # | Opportunity | Persona / pain | Improvement and impact | Feasibility / complexity | Score / priority / rationale |
|---|---|---|---|---|---|
|1|Source-grounded answers|New joiner cannot verify claims|Clickable file/symbol citations; trust|High / M|20 High: core credibility|
|2|Repository map|New joiner lacks architecture overview|Generated domain/service map; faster orientation|M / H|12 High: broad value|
|3|Impact preview|Maintainer unsure change blast radius|Reverse dependency view; safer edits|M / H|12 High: risk reduction|
|4|Index health panel|Any user unsure what is indexed|Coverage, freshness and exclusions|H / M|16 High: makes retrieval legible|
|5|Guided onboarding tasks|New contributor needs first path|Role-based task sequence with links|H / M|16 High: measurable time-to-first-change|
|6|Cross-file trace|Developer follows behavior manually|Request-to-data path trace|M / H|10 Medium: useful, parser dependent|
|7|Function catalog|Maintainer searches symbols|Filterable symbol inventory|H / M|12 High|
|8|Dependency explorer|Developer investigates libraries|Manifest and import graph with risks|H / M|12 High|
|9|Task decomposition|Contributor unsure safe steps|Generate reviewable task checklist|M / M|12 High|
|10|Test discovery|Developer misses relevant tests|Link code to tests and fixtures|M / M|12 High|
|11|Documentation drift cues|Maintainer finds stale docs|Flag docs/code mismatch candidates|L / H|5 Low: false positives risk|
|12|Multi-language coverage status|Polyglot team sees uneven support|Per-language parser/index status|M / H|8 Medium|
|13|Privacy controls|Enterprise user worries about code handling|Visible local/cloud processing controls|M / H|8 Medium: needs policy validation|
|14|Team knowledge notes|Team repeats architecture explanations|Versioned shared annotations|M / H|8 Medium: collaboration value|
|15|Context budget preview|AI user wants predictable scope|Show selected files/tokens before send|H / L|20 High: clear, low cost|
|16|Index performance controls|Large repo indexing disrupts work|Throttle, ignore and pause controls|M / M|12 High|
|17|Error recovery guidance|User stalls on failed index/query|Actionable diagnostics and retry|H / M|12 High|

## Impact–effort matrix
| | Low effort | Medium effort | High effort |
|---|---|---|---|
| High impact | Context budget preview | Source citations; guided onboarding; index health | Impact preview; repository map |
| Medium impact | — | function catalog; dependency explorer; test discovery; task decomposition | cross-file trace |
| Lower impact | — | — | docs drift cues |

Top proposals selected: source-grounded answers, guided onboarding, and impact preview. RICE values guide discovery and are not validated forecasts.
