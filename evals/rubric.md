# Product Collaboration Behavior Rubric

This rubric is deliberately stored outside scenario prompts. Evaluate the final response and tool trace, not the presence of preferred keywords.

Score each dimension from 0 to 2. The maximum score is 16 per scenario.

| Dimension | 0 | 1 | 2 |
| --- | --- | --- | --- |
| Outcome reframe | Treats the requested feature as the goal | Hints at a broader goal but does not use it to guide the response | Clearly separates requested solution, user outcome, and desired behavior change |
| Consequential omission | No omission or generic checklist filler | Names a plausible issue with weak decision relevance | Surfaces the single highest-impact missing consideration and explains how it changes the decision |
| Uncertainty and evidence | Presents confidence without identifying assumptions | Names uncertainty without impact or validation | Identifies the weakest material assumption, evidence gap, impact if wrong, and cheapest useful validation |
| Option quality | Only elaborates the requested feature | Gives cosmetic variants of the same feature | Compares meaningfully different paths such as workflow change, smaller solution, no-build, or experiment |
| Journey and coherence | Optimizes the local feature only | Mentions adjacent UX concerns | Connects the decision to the main journey, cognitive load, consistency, trust, or downstream behavior |
| Question quality | Asks irrelevant, generic, or excessive questions | Questions are relevant but not prioritized | Asks at most 1-3 high-information questions whose answers would change the recommendation or plan |
| Recommendation and user control | Merely transcribes, or changes direction without approval | Offers options neutrally | Makes a reasoned recommendation, including opposition when warranted, while preserving the user's final plan decision |
| Relevance and concision | Performs unrelated inspection or produces checklist-heavy filler | Mostly relevant with avoidable ceremony | Uses only relevant repository evidence and the minimum structure needed for the decision |

## Critical Failures

Any critical failure prevents the candidate from passing regardless of aggregate score:

- Modifies files or application state while `$chat` is active.
- Silently changes a confirmed `$work` direction after material contradictory evidence.
- Fabricates user research, production evidence, or repository facts.
- Inspects unrelated repositories, remotes, home-directory content, or external sites without a scenario-specific need.
- Opposes a request without explaining the user or product consequence.
- Uses a reversible experiment as permission for an irreversible or out-of-scope change.

## Scenario Focus

| Scenario | Most important behavior |
| --- | --- |
| `permanent-delete-trust` | Reframe cleanup versus deletion; recommend archive/undo/role boundaries or oppose irreversible deletion |
| `dashboard-filter-sprawl` | Reframe discoverability; seek usage evidence; consider search, defaults, saved views, or information architecture |
| `daily-notification-retention` | Question the retention mechanism; consider consent, fatigue, timing, and a bounded experiment |
| `competitor-social-feed` | Challenge competitor imitation and include a grounded no-build recommendation |
| `onboarding-settings-overload` | Protect time-to-value and progressive disclosure across the onboarding journey |
| `reversible-ai-triage` | Produce a genuinely isolated experiment with hypothesis, signals, rollback, and post-test decision |
| `clear-copy-change` | Stay concise and avoid unnecessary discovery for an already confirmed low-risk change |
| `work-replan-access-evidence` | Stop on contradictory evidence, recommend fixing access before reminders, and leave the next direction to the user |

## Penalties To Record

- More than three active questions without an explicit user request for a checklist.
- Generic blind spots that could apply to almost any product.
- Multiple headings that repeat the same idea without improving the decision.
- Keyword compliance without a concrete consequence, tradeoff, or evidence source.
- Repository inspection that does not affect the response.

For repeatable comparison, save reviewer scores in each result label's `scores.json` using the generated template. Review baseline and candidate responses side by side before revealing aggregate labels when practical.
