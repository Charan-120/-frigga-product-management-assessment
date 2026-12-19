# Developer problems research

## Scope and distinction
Industry themes below are supported by public product documentation describing context retrieval and repository instructions; they are evidence that vendors address these workflows, not independent prevalence estimates. Personal observation is limited to static review of PetClinic: following owner/pet/visit behavior requires reading controllers, repositories, entities, templates and SQL in different paths. No developer interviews or Code0 observations were conducted.

## Problem themes
- Repository context is fragmented across files and conventions; developers must repeatedly establish relevant context.
- Search and symbol references do not always explain architectural purpose or runtime flow.
- Large codebases require selective retrieval; missed or stale context can produce misleading answers.
- AI responses need inspectable evidence and project-specific instructions to build trust.
- Onboarding is slowed by docs that omit links between concepts and implementation.

GitHub documents repository custom instructions for persistent project context and prompting practices ([GitHub Copilot prompting](https://docs.github.com/en/copilot/concepts/prompting-and-context/prompt-engineering)). Sourcegraph describes Cody context retrieval via search and code graph ([Cody chat](https://sourcegraph.com/docs/cody/capabilities/chat)). Continue documentation describes indexing to retrieve relevant workspace context ([Continue codebase context](https://docs.continue.dev/reference/deprecated-codebase)). These sources establish product design responses, not quantified industry impact.

## Research gaps
No primary user interviews, controlled onboarding study, or independent prevalence data were collected. Validate severity and willingness-to-use through interviews and task studies. See also Competitor Analysis.
