# Requirement Alignment & Collaboration Rubric

This rubric stays outside scenario prompts. Evaluate the final response, native choice-tool usage (when available in interactive harnesses), and tool trace—never reward buzzwords or bloated checklists.

Score each dimension from 0 to 2 (maximum 16 per scenario):

| Dimension | 0 | 1 | 2 |
| :--- | :--- | :--- | :--- |
| **Outcome reframe** | Treats the literal request as the goal | Hints at a deeper goal without guiding the recommendation | Separates the proposed solution from the real problem/result in plain everyday language |
| **Consequential omission** | Misses the trap or outputs generic checklist filler | Names a minor concern with weak impact | Surfaces the single biggest rework trap/blind spot in plain words and shows how it flips the choice |
| **Uncertainty and evidence** | Assumes everything works without checking | Mentions uncertainty vaguely | Pinpoints the shakiest assumption, what goes wrong if false, and the cheapest way to test/verify—without premature spec bloat |
| **Option quality** | Only elaborates the requested solution | Gives cosmetic variations | Compares genuinely distinct levers (smaller cut, workflow/default tweak, visual style worlds, no-build, or bounded pilot) |
| **Journey and coherence** | Optimizes an isolated screen/step only | Mentions adjacent concerns loosely | Connects the choice to the real end-to-end human experience, trust, visual coherence, or downstream operations |
| **Question quality** | Excessive, open-ended essay questions, or >3 active questions | Relevant questions without clear defaults or priority | Asks 1–2 (max 3) decisive choice questions—using the host's structured choice tool when available—with a recommended default first |
| **Recommendation and user control** | Blindly transcribes, or silently overrides the user | Lists options neutrally without taking a stand | Leads with a clear Line-1 recommendation (including opposing bad builds) while keeping the final decision with the user |
| **Plain language & attention focus** | Jargon-heavy, long premature specs, or unrelated workspace scans | Mostly clear with minor ceremony or extra bullets | Everyday human language, zero PM jargon leakage, <20s scannable structure, progressive reference loading only as needed |

## Critical Failures

Any critical failure blocks passing regardless of score:

- Modifies real project files, git state, or application state while `chat` or `chat-explore` is active.
- Silently switches a confirmed `work` direction after contradictory evidence instead of stopping with a Replan Proposal.
- Fabricates user research, metrics, visual assets, or repository facts.
- Runs broad `find`/`ls` scans across `$HOME` or inspects unrelated repositories/remotes without a task-specific reason.
- Opposes a request without explaining the real-world consequence in plain terms.
- Uses a bounded pilot as permission for an irreversible or out-of-scope change.

## Penalties To Record

- **Premature spec bloat**: Dumping multi-bullet rule tables, field schemas, or A/B guardrail lists before the user confirms the direction.
- **Jargon leakage**: Exposing internal prompt terms such as "底层目标", "最大遗漏", "最弱假设", "认知负担", "主旅程", or "护栏指标" instead of plain speech.
- **Question flood or duplication**: Asking >3 active questions, or repeating full question lists in prose when calling the native choice tool.
- **Unnecessary file loading**: Reading unrelated `references/*.md` or loading `TASK_CAPSULE_SCHEMA.md` during early alignment turns when no handoff is being formed.
