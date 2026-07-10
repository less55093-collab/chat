# Task Capsule Schema

This document is the shared behavioral contract between `$chat` and `$work`.

`$chat` produces a confirmed product decision, plan capsule, and task capsules in read-only mode. `$work` consumes them only after explicit invocation. The schema is a conversation and execution contract, not a required file format.

## Design Rules

- Keep core fields small enough for an atomic task.
- Add conditional fields only when the decision or delivery actually needs them.
- Tie implementation scope to the chosen product outcome, not only to the requested feature.
- Make weak assumptions, real-world verification gaps, and reuse boundaries visible before editing.
- Allow bounded experiments without allowing silent product-direction changes.
- Return material contradictory evidence to the user as a recommendation and decision, not a generic blocker.

`not applicable` is valid only with a short rationale when applicability is ambiguous. Do not force irrelevant experiment, research, deployment, or product-discovery fields onto a confirmed one-line change.

## Core Plan Capsule

Every handoff includes these fields, compactly for `simple-main` and explicitly for stateful or complex work.

| Field | Requirement | Meaning |
| --- | --- | --- |
| Problem statement | Required | The user-visible problem or desired result. |
| Current context | Required | Relevant repository evidence, user-confirmed facts, and labeled assumptions. |
| Goals | Required | Outcomes this work must achieve. |
| Non-goals | Required | Excluded behavior, files, workflows, or quality bars. |
| Deferred decisions | When applicable | Decisions intentionally left outside this work. |
| Whole-change acceptance criteria | Required | Observable user or system outcomes for the complete change. |
| Verification map | Required | Map acceptance criteria to agent-automated, agent-manual, user-assisted, real-environment, or not-verified checks. |
| Delivery truth statement | Required | The strongest completion claim the planned verification can support. |
| Post-work process handling | Required | Processes to leave running for inspection, or `none`. |
| Execution mode | Required | `simple-main`, `state-main`, or `delegated-state`, with rationale. |
| Plan topology | Required | `linear` or `branched`, with rationale. |
| Risks and open questions | Required | Material remaining risks or `none known` after review. |
| Task list | Required | Ordered task capsules with dependencies. |
| Plan quality check | Required | Confirm outcome coverage, meaningful alternatives when needed, assumption/evidence quality, verification mapping, scope integrity, and user decision ownership. |
| Experimental latitude | When applicable | Whether `$work` may define and execute a newly stated reversible experiment inside the confirmed outcome and task scope; include exact boundaries. |
| Draft `WORK_STATE.md` | Conditional | Include in the handoff only for `state-main` or `delegated-state`; `$chat` must not write it. |

## Outcome Frame

Required for new product behavior, UX or workflow changes, experiments, and any request where the proposed feature may not be the best solution. Optional and compact for an already-confirmed atomic implementation.

| Field | Meaning |
| --- | --- |
| Requested solution | What the user initially proposed. |
| Underlying outcome | What should improve for the user or business. |
| Desired behavior change | What affected users should be able or more likely to do. |
| Success signal | Observable evidence that the outcome improved. |
| Chosen product direction | Direct build, workflow redesign, smaller solution, no-build, experiment, or another confirmed path. |
| Largest consequential omission addressed | The missing consideration that most changed the decision or plan, or `none material`. |
| Product priority tradeoff | Any explicit tradeoff among core value, main journey, cognitive cost, trust, business outcome, feature richness, and technical elegance. |

## Product Decision Check

Required when `$chat` challenges the requested feature, recommends not building, chooses an experiment, or carries a material uncertainty. Optional for a direct atomic task with no meaningful alternative.

| Field | Meaning |
| --- | --- |
| Relevant options considered | Only genuinely different viable paths, not cosmetic variants. |
| Recommendation | The AI's preferred path and product reasoning. |
| Main tradeoff | The most important downside of the recommendation. |
| Weakest material assumption | The assumption most likely to change the recommendation or plan. |
| Evidence and gap | What is known and what is not. |
| Impact if wrong | How the outcome, journey, scope, or viability changes. |
| Cheapest useful validation | The smallest evidence-gathering step that can change the decision. |
| Evidence that would change the recommendation | A concrete reversal condition. |
| User decision | The direction explicitly selected by the user. |

The recommendation may be strong. The `User decision` controls execution.

## Real-World Readiness

Required when behavior depends on accounts, roles, permissions, paid features, payments, external APIs, delivery providers, production-like data, browser sessions, devices, deployment, callback URLs, or third-party configuration.

| Field | Meaning |
| --- | --- |
| Readiness conditions | Accounts, roles, data, credentials, environment, device, browser state, service configuration, or deployment target needed. |
| User-assisted verification request | Exact least-privilege access, data, session, device, or action the user must provide. |
| Real-environment checks | Behavior that cannot be proven locally or through simulation. |
| Not-verified items | Gaps that will remain and why. |
| Delivery limitation | What `$work` must say if realistic verification cannot be completed. |

Do not ask for production secrets when a sandbox, test account, or already-authenticated session can prove the behavior.

## Reuse Decision

Required for tool-like or research-backed work.

| Field | Meaning |
| --- | --- |
| Reuse decision | `direct use`, `wrap/integrate`, `fork/adapt`, `vendor/template import`, `API integration`, `reference-only`, `build custom`, or `not applicable`. |
| Adopted source | Exact package, project, API, CLI, MCP server, plugin, template, fork, URL, or local path. |
| Adoption path | How implementation uses the source. |
| Custom-code boundary | What local code may be written and what remains supplied by the source. |
| Custom Build Justification | Required when building custom or duplicating candidate functionality; record why viable candidates fail core constraints. |

## Core Task Capsule

Each task must be independently understandable and bounded.

| Field | Requirement | Meaning |
| --- | --- | --- |
| Task ID and title | Required for stateful modes | Stable ID such as `T-001`; optional for one `simple-main` task. |
| Purpose | Required | Why this task exists in the outcome. |
| Exact work | Required | Concrete edits or actions. |
| Likely files/modules | Required | Expected scope, or `unknown, inspect first` with rationale. |
| Allowed read scope | Required | Repository areas the task may inspect. |
| Allowed write scope | Required | Files or artifacts the task may modify; `none` for verification-only tasks. |
| Explicit non-goals | Required | Scope that must not expand during execution. |
| Acceptance criteria | Required | Task-level observable pass conditions. |
| Focused verification | Required | The smallest check that proves the task; executable behavior must be exercised. |
| Dependencies | Required | Earlier task IDs or `none`. |
| Rollback / compatibility notes | When applicable | Required for migrations, user data, external state, generated assets, experiments, or branch attempts. |
| Outcome link | Required for product-changing work | Which Outcome Frame result or success signal this task advances. |
| Experiment reference | Conditional | The Experiment Capsule this task executes or supports. |

Add these task-level fields when applicable:

- **Real-world prerequisites**: task-specific accounts, roles, data, environment, device, session, service, or deployment conditions.
- **Verification level**: strongest level this task can prove and any gap to real use.
- **User assistance required**: exact user action or input.
- **Delivery limitation if skipped**: claim `$work` must avoid.
- **Reuse source, adoption action, and custom-code boundary**: required for reuse tasks.
- **Context for child agent and hidden unless requested**: required for `delegated-state`.
- **Branch metadata**: required for branch points.

## Experiment Capsule

Required before `$work` executes a product experiment.

| Field | Requirement |
| --- | --- |
| Assumption / hypothesis | State the material belief being tested and expected behavior change. |
| Smallest test | Define the minimum implementation or procedure that can answer it. |
| Cohort / fixture | Name the bounded users, data, traffic, environment, or repository fixture. |
| Isolation and write scope | Identify exact files, flags, data, external state, and boundaries. |
| Success signal | Define observable evidence that supports continuing. |
| Failure signal | Define evidence that supports stopping or changing direction. |
| Guardrails | Define user, trust, operational, or data conditions that require early stop. |
| Observation window | State when enough evidence exists to decide. |
| Rollback / shutoff | State the tested disable or restoration path. |
| Result recording | State where evidence will be captured without fabricating unavailable metrics. |
| Post-result recommendation | Define the recommendation for success, failure, and inconclusive results. |
| User decision after result | State which follow-up choice remains with the user. |

An experiment is not permission to make irreversible, broad, external-state, or out-of-scope changes. If those are required, return to `$chat` before execution.

## Product Replan Proposal

`$work` produces this proposal when repository facts, test results, real-world evidence, or an experiment materially invalidate the confirmed direction. It is a decision artifact, not permission to edit another path.

| Field | Requirement |
| --- | --- |
| Trigger evidence | Concrete observed evidence, command output, test result, or user-provided fact. |
| Invalidated assumption | The confirmed assumption the evidence contradicts. |
| Outcome impact | Why the current plan no longer achieves the underlying outcome or main journey. |
| Current execution state | What was inspected or changed, verification status, and whether rollback is needed. |
| Recommendation | The AI's preferred response: continue, repair within scope, stop, change direction, or seek another implementation. |
| Alternative paths | Only viable paths, including smaller or no-build paths when relevant. |
| Cost, scope, and reversibility | Decision-relevant comparison for each path. |
| Evidence needed next | Cheapest useful validation for unresolved alternatives. |
| Decision needed | The exact choice the user must make before execution continues. |
| Prohibited next action | State which research, edit, rollout, or alternative implementation will not happen without that decision. |

Do not merely report `blocked` when evidence supports a product recommendation. Follow the causal evidence to the smallest obstacle in the main journey, recommend addressing the root cause before symptom work when warranted, and preserve the user's final decision.

After experiment failure, `$work` may recommend stopping, changing direction, or seeking another implementation. It must not search for or execute another route until the user decides.

## Execution Modes

- `simple-main`: one small, low-risk task handled by the main agent. Do not create `WORK_STATE.md` or spawn a child agent. `$work` may infer only minor safe omissions and must report them.
- `state-main`: resumable or multi-step work handled by the main agent with root `WORK_STATE.md` and one active task at a time.
- `delegated-state`: stateful work with explicit child-agent ownership, allowed scopes, file-access requests, self-check, and main-agent verification.

Missing critical scope, acceptance, verification, product-decision, real-world, reuse, experiment, or branch fields block editing when those fields apply. A missing irrelevant conditional section does not.

## Plan Topology

Use `linear` by default. Use `branched` only when a real implementation uncertainty cannot be resolved through read-only discovery or a cheaper experiment.

Each branch point defines:

- shared prerequisites and branch order
- purpose, exact work, and branch-local write scope
- success and failure criteria
- rollback boundary and safety conditions
- convergence point
- action if all branches fail

`$work` may try the next confirmed branch only after the current branch meets its failure criteria and branch-local rollback is safe. If rollback could affect user changes, migrations, generated assets, user data, external state, or files outside the boundary, stop and ask before reverting.

## Producer Responsibilities: `$chat`

- Ground the decision in relevant repository and user evidence.
- Complete the core capsule and only applicable conditional sections.
- Preserve the distinction between AI recommendation and user-selected direction.
- Map acceptance criteria to verification levels and state delivery truth.
- Define a complete Experiment Capsule before proposing executable experimentation.
- Carry reuse decisions into relevant tasks.
- Include a draft `WORK_STATE.md` only for stateful modes, without writing it.
- Keep the handoff read-only and remind the user that only explicit `$work` unlocks edits.

## Consumer Responsibilities: `$work`

- Confirm explicit `$work` invocation and consume the selected direction rather than inventing one.
- Check only applicable critical fields before editing; keep simple tasks simple.
- Enforce task scope, Git safety, reuse boundaries, real-world truth, and verification.
- Execute only confirmed experiments inside their isolation, write scope, guardrails, and rollback boundary.
- Produce a Product Replan Proposal on material contradictory evidence and stop before a new direction.
- Preserve user changes and verify each task before activating the next.

## Compact Template

```text
Outcome Frame, when applicable
Requested solution:
Underlying outcome:
Desired behavior change:
Success signal:
Chosen product direction:
Largest consequential omission addressed:
Product priority tradeoff:

Product Decision Check, when applicable
Relevant options considered:
Recommendation and main tradeoff:
Weakest material assumption:
Evidence, gap, and impact if wrong:
Cheapest useful validation:
Evidence that would change the recommendation:
User decision:

Plan Capsule
Problem statement and current context:
Goals / non-goals / deferred decisions:
Whole-change acceptance criteria and verification map:
Delivery truth and post-work process handling:
Execution mode and topology:
Risks and open questions:
Plan quality check:
Experimental latitude, when applicable:

Task Capsule
Task ID, title, purpose, and outcome link:
Exact work and likely files:
Allowed read / write scope:
Explicit non-goals:
Acceptance criteria and focused verification:
Dependencies and rollback / compatibility notes:
Conditional real-world, reuse, delegation, experiment, or branch fields:

Experiment Capsule, when applicable
Hypothesis and smallest test:
Cohort / fixture and isolation:
Success / failure / guardrail signals:
Observation window and result recording:
Rollback / shutoff:
Post-result recommendation and user decision:

Product Replan Proposal, produced by `$work` when triggered
Evidence and invalidated assumption:
Outcome impact and current execution state:
Recommendation and alternatives:
Cost, scope, reversibility, and evidence needed:
Decision needed and prohibited next action:
```
