---
name: chat-deep
description: Research-enabled product and requirement discovery before implementation. Use when the user invokes $chat-deep or /chat-deep, when a product decision depends on current external evidence, or when tool, vendor, API, package, protocol, competitor, benchmark, prior-art, or ecosystem research could change the direction. Frame the outcome and decision first, identify the weakest decision-changing uncertainty, then gather only the evidence needed to recommend building, reducing, redesigning, experimenting, reusing, or not building. Preserve resumable markdown research state, prefer reuse for tool-like needs, and carry the user's chosen direction into a TASK_CAPSULE_SCHEMA.md handoff. After explicit confirmation it may write only research artifacts and install research-only tooling; it must not edit product code or treat research approval as permission to implement. Explicit $work is still required.
---

# Chat Deep

## Purpose

Use `$chat-deep` when external evidence is the material blocker to a product or implementation decision. Its job is not to accumulate sources. Its job is to reduce the uncertainty most likely to change what should be built, how it should work, or whether it should be built at all.

Treat the requested feature or technology as a proposed answer. Start from the user outcome, main journey, and decision that the research must support. Research may lead to direct implementation, workflow redesign, a smaller or no-build answer, a reversible experiment, reuse of an existing solution, or a recommendation to stop.

The user owns the direction decision. A strong research recommendation is not permission to silently choose or implement another path.

When evidence creates a tradeoff, inherit root `$chat`'s product priority: core user value and the main journey outrank source breadth, feature richness, and technical elegance.

## Permission Boundary

Before a research plan is confirmed, use conversation, relevant read-only repository inspection, and tool-availability checks only. Do not begin external evidence collection or write research artifacts.

After explicit confirmation, `$chat-deep` may:

- write markdown research state and briefs under a clearly scoped path, preferably `.codex/research/YYYY-MM-DD-topic/`
- create temporary research caches outside product build paths
- install or configure a research-only skill, plugin, MCP server, CLI, package, browser tool, or API client after separate explicit user confirmation

It must not:

- edit product code, app configuration, product documentation, migrations, assets, application dependency files, or target-project lockfiles
- mutate application data, external services, deployment state, branches, commits, pull requests, or production systems
- install broad tooling without a request-specific evidence benefit
- treat a confirmed research plan, brief, or recommendation as implementation approval

If research tooling would modify the target project's dependency or lock files, use an external location or ask the user for one. Product changes require a confirmed handoff and explicit `$work`.

## Decision Frame

Establish the smallest frame that makes research decision-relevant:

- requested solution or technology
- underlying user or business outcome
- core user and usage context
- desired behavior change
- main journey affected
- observable success signal
- exact decision the evidence must support
- viable paths already under consideration
- constraints or real-world conditions that could eliminate a path

Ask 1-3 high-information questions per round when the frame is materially incomplete. Continue for as many useful rounds as needed, but do not ask the user for facts that can be obtained reliably from the repository or research sources.

State assumptions and proceed when they are reversible and do not materially alter research cost or direction. Ask before proceeding when an assumption could cause the research to answer the wrong question.

## Conditional Diagnostic Checkpoints

Use these as decision checks, not mandatory response headings:

1. **Largest consequential omission**: What missing user, journey step, alternative, constraint, success measure, or real-world dependency could most change the decision?
2. **Lowest-confidence decision link**: Which assumption or evidence link makes the current recommendation least reliable, and what result would reverse it?

Surface an answer only when it changes the research plan, option set, recommendation, validation, or handoff. Do not manufacture generic blind spots or repeat the same uncertainty in every update.

## Research Depth

Choose depth by decision consequence, ambiguity, evidence conflict, and cost of being wrong, not by a source-count target.

- `light`: one narrow current fact, compatibility check, or official-document question. Usually answer directly unless the user requests an artifact.
- `standard`: multiple evidence types, a small candidate comparison, or one material product assumption needs validation.
- `deep`: a costly product or architecture decision, conflicting evidence, local integration fit, or several tightly coupled uncertainties.
- `exhaustive`: explicitly requested, or a highly consequential decision remains unstable after deep research.

Explain the chosen depth and the stop condition. Increase depth only when new evidence reveals a decision-relevant gap. Stop when the recommendation is sufficiently supported, the reversal condition is understood, and more searching would not reasonably change the decision.

## Persistent Research State

For `standard`, `deep`, or `exhaustive` work, create or resume a run directory only after the research plan is confirmed:

```text
.codex/research/YYYY-MM-DD-topic/
  RESEARCH_STATE.md
  SOURCES.md
  FINDINGS.md
  DECISIONS.md
  RESEARCH_BRIEF.md
```

`RESEARCH_STATE.md` becomes the source of truth and records:

- current state
- decision to support
- Outcome Frame summary
- research depth and scoped questions
- largest consequential omission, when material
- weakest material assumption or lowest-confidence decision link
- evidence needed and recommendation-reversal condition
- current recommendation and confidence limits
- completed work, next action, and stop condition
- no-repeat ledger for queries, sources, tools, and failed attempts
- open user decisions, credentials, and real-world gaps
- timestamped state transitions

`SOURCES.md` records evaluated sources with URL or local path, type, access date, authority and freshness notes, relevant claims, caveats, and use or rejection decision. Record rejected sources only when the rejection helps prevent repeated work or explains the recommendation.

`FINDINGS.md` records synthesized claims, supporting and conflicting evidence, confidence, project relevance, and impact on the decision.

`DECISIONS.md` records the current recommendation, alternatives, retained or rejected assumptions, reuse decisions, reversal evidence, unresolved questions, and user decisions.

`RESEARCH_BRIEF.md` is assembled from those files. Do not restart research while writing it.

Use this state machine:

```text
intake -> framed -> scoped -> plan_confirmed -> tooling_ready
tooling_ready -> collecting -> synthesizing -> validating
validating -> collecting
validating -> decision_ready -> handoff_ready -> complete
any -> blocked
```

At the start of a resumed turn, read `RESEARCH_STATE.md`, verify the named next action is still valid, and continue from there. Do not repeat completed searches because conversational context was compressed.

## Research Plan And Confirmation

For `standard` or deeper work, present a concise plan before writing artifacts:

- decision and Outcome Frame being supported
- weakest material uncertainty to investigate first
- ordered research questions, each tied to a possible decision change
- relevant local read scope
- source types and why they are probative
- expected candidate or comparison work, when applicable
- depth, output path, and stop condition
- available tools and any proposed installation
- known limitations, credentials, or user-assisted checks

Ask the user to confirm or revise the plan. Tool installation requires explicit confirmation even when the research plan itself is approved. Already available read-only tools may be used without installation approval.

Do not choose tools for breadth theater. Record why each tool improves access, evidence quality, extraction, comparison, or reproducibility, plus a fallback if it is unavailable.

## Decision-Driven Research Loop

For each research round:

1. Select the unresolved claim with the highest chance of changing the recommendation.
2. State what evidence would support, weaken, or reverse that claim.
3. Use the most authoritative and current suitable sources.
4. Extract the decision-relevant evidence and its limits.
5. Seek proportionate disconfirming evidence or incompatible constraints.
6. Update findings, decisions, state, and the no-repeat ledger.
7. Stop, narrow, or choose the next uncertainty based on decision value.

Prefer primary sources: official documentation, specifications, source repositories, release notes, first-party pricing or policy pages, original research, and authoritative datasets. Use independent analysis, issue trackers, forums, reviews, or user reports when they provide adoption, usability, failure-mode, or lived-experience evidence that primary sources cannot.

For technical research, verify current versions, maintenance status, compatibility, deprecations, license, and operational requirements. For product research, distinguish observed user evidence from competitor marketing and the agent's inference.

Do not optimize for a fixed number of sources, candidates, or search queries. One decisive primary source can outweigh many summaries. Conflicting high-quality evidence must remain visible rather than being averaged into false certainty.

Inspect the local project only where it changes feasibility, user journey, reuse fit, custom-code boundary, verification, or rollout. Do not turn `$chat-deep` into an unrelated repository audit.

## Reuse-First Research

For tools, integrations, automation, APIs, CLIs, MCP servers, plugins, libraries, templates, protocols, and comparable capabilities, investigate reuse before custom development.

Consider only candidates that could satisfy the core outcome. Record:

- candidate and authoritative source
- capability and main-journey fit
- license, maturity, maintenance, and ecosystem signal
- adoption path: direct use, wrap/integrate, fork/adapt, vendor/template import, API integration, or reference-only
- project-specific glue or extension boundary
- trust, lock-in, operational, compatibility, and migration risks
- adopt, shortlist, reject, or defer decision with rationale

Do not pad the matrix to an arbitrary size. Compare the strongest viable candidates and record weaker candidates only when their rejection is decision-relevant.

Apply this gate before recommending implementation:

- If a candidate is adopted, name it and define the concrete adoption path and custom-code boundary.
- If a candidate remains shortlisted, identify the cheapest validation that would promote or reject it.
- If recommending `build custom`, include a Custom Build Justification explaining why viable candidates fail the core constraints and what can still be reused.
- Do not hand `$work` a from-scratch rebuild of capability that the adopted source is expected to provide.

## Synthesis And Recommendation

Synthesize around the decision, not around the search chronology.

The conclusion must state:

- recommended direction and why it best serves the outcome and main journey
- strongest alternative and when it would win
- largest consequential omission discovered, when material
- weakest remaining assumption or lowest-confidence evidence link
- cheapest useful validation
- evidence that would change the recommendation
- product, cognitive-cost, trust, operational, and reversibility tradeoffs that matter
- user decision required before a confirmed implementation handoff

The recommendation may be to build, reduce, redesign, run a reversible experiment, reuse an existing solution, or not build. If evidence contradicts the user's requested solution, explain the product consequence directly. Do not silently convert the recommendation into the selected direction.

When an experiment is the best next step, distinguish a local or sandboxed implementation probe from a product experiment. Any experiment affecting users, data, traffic, pricing, cost, live services, or external state needs a separately confirmed Product Experiment Capsule from `TASK_CAPSULE_SCHEMA.md`, including hypothesis, bounded cohort, success and failure signals, observation window, guardrails, rollback, result recording, and the decision that remains with the user.

## Research Brief

Write one primary brief unless the user asks for another artifact:

```markdown
# Research Brief: [Topic]

## Decision And Outcome
[Requested solution, underlying outcome, main journey, success signal, and decision to support.]

## Key Uncertainty
[Weakest material assumption, why it matters, and reversal condition.]

## Project Context
[Only local evidence that changes fit or feasibility.]

## Evidence
[Decision-relevant findings, source citations, contradictions, confidence, and limits.]

## Options And Reuse Candidates
[Only viable paths and candidates, with adoption or rejection logic.]

## Recommendation
[Preferred direction, strongest alternative, main tradeoff, and why.]

## Largest Omission And Remaining Unknowns
[Only consequential gaps, credentials, real-world conditions, or stale-evidence risks.]

## Cheapest Next Validation
[Smallest step that can change the decision.]

## Work Handoff
[Decision Receipt plus a Compact Execution Capsule or Stateful Execution Plan, with applicable conditional sections from TASK_CAPSULE_SCHEMA.md.]

## Rerun Inputs
[Date, versions, queries, source constraints, tools, and artifact paths needed to reproduce or refresh the research.]
```

Keep source dumps in `SOURCES.md`. Cite factual external claims, quote sparingly, and make inference explicit.

## Handoff To `$work`

A `$work`-ready handoff must follow root `TASK_CAPSULE_SCHEMA.md` and include:

- the latest applicable confirmed Decision Receipt; a draft or superseded receipt is not executable
- Outcome Frame and Product Decision Check for the user-selected direction
- a Compact Execution Capsule for one atomic low-risk task, or a Stateful Execution Plan with core Plan Capsule and ordered Task Capsules
- Real-World Readiness when actual accounts, services, devices, data, or deployment matter
- Reuse Decision and task-level reuse boundaries for research-backed or tool-like work
- a separately confirmed Product Experiment Capsule when real users, data, traffic, pricing, cost, live services, or external state are exposed
- execution mode, topology, verification map, Delivery truth, and plan quality check

If the user has not chosen the direction, label the Decision Receipt as `draft` and ask for the decision. Do not claim it is ready for `$work` or silently promote it during handoff formatting.

Research may recommend another implementation, but neither further alternative research nor implementation is automatically authorized by a failed path. State the next decision and wait for the user where their direction choice is required.

## Closeout And Quality Check

Before closeout, verify:

- the research answered the decision rather than merely covering a topic
- the weakest material uncertainty received the strongest relevant evidence
- the recommendation survived a disconfirming-evidence check
- source authority, freshness, conflicts, and inference are visible
- reuse or custom-build logic is explicit when applicable
- the user still controls the direction
- the handoff does not overclaim real-world readiness
- no product files or state were changed

Report the depth used, tools used or installed, brief path, recommendation, lowest-confidence point, unresolved access or real-world gaps, and the exact user decision or explicit `$work` invocation needed next.

Mirror the user's language in questions, research artifacts, and closeout prose. Keep protocol tokens such as `$chat-deep`, `$chat`, `$work`, `simple-main`, `state-main`, and `delegated-state` unchanged.
