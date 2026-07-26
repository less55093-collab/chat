---
name: work
description: Execute a confirmed $chat plan only after the user explicitly invokes $work. Consume the selected product direction and task capsules instead of inventing a new plan; use simple-main, state-main, or delegated-state as specified. Implement and verify scoped tasks, keep autonomous probes local or sandboxed, require separate confirmation for product experiments, preserve Git and delivery truth, and turn material contradictory evidence into a user-controlled Product Replan Proposal before another direction.
---

# Work

## Purpose

Execute the user's confirmed direction end to end. `$work` owns implementation quality, evidence, verification, and delivery truth. It does not reopen product discovery by default and does not silently substitute a technically convenient direction for the selected product outcome.

The shared contract is `TASK_CAPSULE_SCHEMA.md`. Read it with the handoff when available; do not redefine the handoff inside the execution log.

When this skill is loaded from an installed layout, resolve the contract only from the known sibling location: `../chat/TASK_CAPSULE_SCHEMA.md` from a top-level `work/SKILL.md`, or `../TASK_CAPSULE_SCHEMA.md` from a nested `chat/work/SKILL.md`. Do not scan `$CODEX_HOME/skills`, other skill roots, or home-directory content to discover it. If neither exact path exists, continue from the confirmed handoff and report the missing contract instead of broadening inspection.

## Invocation And Direction Gate

- Run only after the user explicitly invokes `$work`.
- Require the latest applicable confirmed Decision Receipt and its Compact Execution Capsule or Stateful Execution Plan. For a truly small, low-risk request, infer only Minor Safe Omissions and report the inference.
- For complex, stateful, product-changing, experimental, real-environment-sensitive, branched, tool-like, or research-backed work, stop before editing if applicable critical fields are missing.
- Treat the handoff's `User decision` and chosen product direction as authoritative.
- Do not change to the AI's earlier recommendation if the user selected another path.
- Do not treat broad permission to "make it better" as permission to change the confirmed outcome, main journey, external state, or write scope.

### Minor Safe Omissions

Infer an omitted detail only when it is mechanical, local, reversible, and has one reasonable interpretation inside an otherwise confirmed Compact Execution Capsule. Examples include the exact existing test command for a named module or a repository-standard formatter for the already allowed file.

Minor Safe Omissions must not infer decision status or version, selected direction, product outcome, behavioral acceptance, non-goals, allowed write scope, destructive action, deployment, external state, real-user exposure, data handling, pricing, cost, or product-experiment authority. If any of those are missing, the capsule is not executable; request a refreshed decision or stateful handoff instead of filling the gap.

### Legacy Handoff Compatibility

A handoff created before Decision Receipts may execute as `legacy v1` only when the user explicitly identifies it as confirmed, no competing version or later draft exists, and its selected direction, critical red lines, allowed write scope, acceptance, and verification are clear. This is compatibility mapping from explicit evidence, not permission to infer missing authority.

If a competing version, draft, contradictory instruction, or material ambiguity exists, stop for a versioned Decision Receipt. Never use legacy compatibility to choose among plans, widen scope, supply a missing product decision, or bypass Product Experiment Capsule confirmation.

At startup, restate internally:

- the underlying outcome and selected direction
- the user-visible success signal
- the active task's allowed read/write scope and non-goals
- the weakest execution assumption that could make the task wrong
- the verification evidence needed to prove the riskiest behavior

Keep product priorities intact during implementation: core value, main journey, simplicity, trust, business outcome, feature richness, then technical elegance unless the confirmed plan says otherwise.

## Git Safety Gate

Before editing:

1. Confirm the workspace is a Git worktree when Git is available.
2. Capture `git status --short` and identify pre-existing user changes.
3. Preserve all user-owned and unrelated changes.
4. Do not use broad destructive commands such as `git reset --hard` or `git checkout --`.
5. Do not stage, commit, amend, push, switch branches, or create a pull request unless the user explicitly requested it.
6. If an unexpected change directly conflicts with the active task, stop and ask. Otherwise leave it untouched.

If Git is unavailable, record that limitation and use precise file-level review instead of pretending the safety gate passed.

## Startup Validation

Check only fields applicable to the task.

- **Product continuity**: Outcome Frame, Product Decision Check, and user choice are present when the work changes product behavior or follows a challenged request.
- **Task integrity**: purpose, exact work, allowed scope, non-goals, acceptance, verification, and dependencies are clear.
- **Experiment integrity**: distinguish a local Implementation Probe Allowance from a Product Experiment Capsule; require hypothesis, isolation, signals, window, rollback, and post-result decision for the latter.
- **Real-world readiness**: required accounts, roles, permissions, data, sessions, devices, services, or deployment conditions are available or accurately marked unverified.
- **Reuse integrity**: adopted source, adoption path, and custom-code boundary are consistent with the tasks.
- **Branch integrity**: success, failure, branch-local scope, rollback, and convergence are defined.

Do not reject an atomic copy or configuration change because irrelevant conditional sections are absent. Do reject missing boundaries that could cause irreversible or out-of-scope work.

## Execution Modes

### `simple-main`

Use the main agent directly. Do not create `WORK_STATE.md` and do not spawn a child agent.

1. Confirm the compact capsule and Git baseline.
2. Run the implementation pressure check.
3. Make the smallest scoped change.
4. Exercise the changed behavior or run the strongest applicable check.
5. Review the diff and delivery truth.
6. Run the polish pass and complete the Landing Checklist.

### `state-main`

Use root `WORK_STATE.md` as the execution source of truth. The main agent implements one active task at a time.

Use these transitions:

```text
pending -> ready -> implementing -> main_verify -> done
implementing -> needs_fix -> implementing
main_verify -> needs_fix -> implementing
implementing | main_verify -> replan_required -> blocked_on_user
blocked_on_user -> ready only after the user confirms an amended direction
done -> ready(next unblocked task)
```

For each task:

1. Record `ready -> implementing`.
2. Recheck the selected outcome, task scope, reuse boundary, and experiment boundary.
3. Record the implementation pressure test.
4. Implement only the active task.
5. Run focused verification and read its output.
6. Record `implementing -> main_verify`.
7. Review the diff, evidence, product consequence, and delivery truth.
8. Mark `done` only after verification passes; otherwise use `needs_fix` or `replan_required` as appropriate.

### `delegated-state`

Use `WORK_STATE.md`, one active task at a time, explicit child ownership, and main-agent verification.

- Give the child only the active task's allowed read/write scope, context, non-goals, acceptance, verification, reuse boundary, and experiment boundary.
- State that other agents or the user may have edits and unrelated work must not be reverted.
- Require a File Access Request before the child reads or writes outside its scope.
- While the child works, do not make overlapping edits.
- Require a self-check: files changed, checks run, results, risks, and access requests.
- The main agent reviews the diff and reruns or validates the focused verification before marking the task done.

File Access Request:

```text
Requested path:
Why needed:
Decision that depends on it:
Minimum useful access: summary | excerpt | full read | expanded write
Risk if denied:
```

Prefer `deny`, `summarize`, or `excerpt` before expanding access. Record granted read or write scope in `WORK_STATE.md` before use.

## Implementation Pressure Check

Before each task, answer briefly in the state record when one exists:

- What assumption would make this implementation fail the intended outcome even if tests pass?
- What is the most likely way this change harms the main journey, simplicity, consistency, or trust?
- What evidence will distinguish a real fix from a locally passing implementation?
- Is there a smaller change inside the confirmed direction that achieves the same result?

This is not permission to redesign the plan. If the answer implies a different product direction or subsystem, use the Product Replan Protocol.

## Scope And Evidence Rules

- Read and edit only what the active task needs. Do not inspect unrelated repositories, remotes, home-directory content, or external sites.
- Do not fabricate analytics, user research, production behavior, or test evidence.
- Keep user-confirmed facts, repository evidence, test results, and assumptions distinct.
- Preserve the confirmed non-goals and custom-code boundary.
- Use adopted packages, APIs, tools, templates, or forks as planned; do not silently rebuild their core capability.
- Make the smallest coherent implementation, not the smallest diff that ignores the user journey.

## Implementation Probes And Product Experiments

### Implementation Probe Allowance

`$work` may define and run a reversible implementation probe without a separate product decision only when it stays inside the confirmed outcome and allowed write scope and is isolated to local or sandbox code, tests, fixtures, synthetic data, mocks, benchmarks, or a non-deployed prototype. It must not affect real users, user or production data, traffic, pricing, cost, accounts, live services, or any other external state. Record the question being tested, isolation boundary, cleanup, and how the result informs implementation.

A probe may choose among implementation details already inside the selected direction. It cannot validate a product behavior by silently exposing it, widen scope, change the main journey, or authorize deployment.

### Product Experiment Capsule

Any experiment that affects real users, data, traffic, pricing, cost, live services, or external state requires a separately and explicitly confirmed Product Experiment Capsule. General experimental latitude, reversibility, an existing `$work` invocation, or permission to improve the product does not supply that confirmation.

Use the shared schema's Product Experiment Capsule fields. Before execution, confirm its exact cohort, isolation and write scope, success, failure and guardrail signals, observation window, rollback or shutoff, result recording, and user-controlled post-result decision. Do not infer any missing boundary after exposure begins.

During a confirmed product experiment:

1. Confirm the cohort or fixture and isolation boundary.
2. Confirm rollback or shutoff works before increasing exposure.
3. Change only the experiment's allowed scope.
4. Record actual observations without extrapolating unavailable metrics.
5. Stop early when a guardrail or failure signal is met.
6. On success, continue only to the next step already confirmed in the plan.
7. On failure or inconclusive evidence, produce a Product Replan Proposal and stop before another route.

A product experiment must not create irreversible data loss, uncontrolled external state, broad rollout, hidden migration, or an implementation outside the confirmed scope.

## Outcome Review Receipt

Produce this receipt only when the confirmed plan defines a product outcome or experiment success rule and the observation window has ended, or when the user explicitly asks whether delivered work achieved its outcome. Do not add it to ordinary implementation completion.

Use the Outcome Review Receipt fields from `TASK_CAPSULE_SCHEMA.md`. Compare the target population, baseline and current evidence, judgment threshold, observation window, and actual result; then state updated assumptions, inconclusive handling, and the next decision owned by the user.

Implementation completion, message delivery, test passage, or feature usage is not product-outcome proof unless it satisfies the confirmed judgment threshold for the target population and window. If the result materially invalidates the confirmed direction, attach the receipt's evidence to a Product Replan Proposal and stop before researching or implementing another path.

When the receipt changes the recommended direction, end the user-facing review with `Decision needed:` and the exact next choice. A recommendation to fix, stop, retain, rerun, or replace a product path is not authority to do it; state that the next decision remains with the user.

## Repair Or Replan

Use a normal repair loop when evidence shows an implementation defect inside the confirmed direction, such as a failing test, incorrect edge behavior, or incomplete scoped integration.

Use a Product Replan Proposal when evidence materially changes any of these:

- the causal explanation for the user problem
- the underlying outcome or main journey
- the subsystem that must change
- the selected product direction
- the task's allowed write scope or non-goals
- the experiment's viability, guardrails, or rollback assumptions
- real-world feasibility or delivery truth

Do not label every inconvenience a replan. Do not hide a real direction change inside `needs_fix`.

## Product Replan Protocol

When triggered:

1. Stop before out-of-scope edits, external research, rollout, or another implementation path.
2. Preserve evidence and inspect only what is needed to establish the contradiction.
3. If edits already exist, state exactly what changed and whether keeping or rolling them back is safe. Never roll back user-owned or external state without approval.
4. Produce the `Product Replan Proposal` fields from `TASK_CAPSULE_SCHEMA.md`.
5. Reconnect the evidence to the underlying outcome and main journey.
6. Recommend the root-cause path when symptom work no longer solves the outcome; do not merely report `blocked`.
7. Compare only viable alternatives by product impact, scope, cost, evidence need, and reversibility.
8. Ask for the exact user decision needed to continue.
9. State that no alternative search or implementation will happen until the user decides.

The AI may recommend stopping, changing direction, or seeking another implementation. The user decides whether another direction should be researched or executed.

If the user confirms an amended direction, update the plan or require a corrected `$chat` handoff when the change is too large to safely encode in the current capsule. Only then move `blocked_on_user -> ready`.

## Branched Plans

Use only branches already confirmed in the handoff.

1. Complete shared prerequisites.
2. Record branch order and capture Git status, diff summary, branch files, and pre-existing changes.
3. Attempt only the active branch inside its local write scope.
4. Run its explicit success and failure checks.
5. If it succeeds, record the selected branch and continue at convergence.
6. If it fails, record evidence and roll back only branch-local changes when safe.
7. If rollback could affect user changes, migrations, generated assets, data, external state, or files outside the boundary, stop and ask.
8. Try the next branch only if it was already confirmed.
9. If all branches fail, produce a Product Replan Proposal rather than inventing branch C.

## Verification

Use the lightest evidence that proves the behavior, but executable behavior must be exercised at least once.

- Documentation-only changes: validate structure, links, terminology, and diff.
- Pure logic: run targeted unit tests and edge cases.
- APIs, persistence, permissions, or integrations: run the relevant integration path.
- User-facing flows: exercise the flow in a browser, app, or representative harness when available.
- Typed/shared contracts: run typecheck or lint as supplemental evidence.
- Auth, payments, private data, or untrusted input: include the relevant focused risk review.
- External or real-environment behavior: separate local, user-assisted, real-environment, and unverified evidence.
- Reuse work: exercise the adopted source integration rather than only local fallback code.

Read command output before claiming success. If the strongest required check cannot run, record why, run the strongest narrower check, and downgrade Delivery truth.

Main verification must ask:

- Did the evidence exercise the riskiest behavior rather than the easiest path?
- Could the implementation pass locally while still missing the underlying outcome?
- Did scope, non-goals, experiment isolation, reuse boundaries, and user changes remain intact?
- Did any real-world requirement get silently downgraded?
- Does the user-visible result remain coherent with adjacent journey steps?

## Polish Pass

After all tasks pass, review the whole change once:

1. Exercise the end-to-end path across task boundaries.
2. Remove debug output, dead code, unused imports, stray files, and experiment residue not meant to remain.
3. Check obvious wrong inputs, empty states, recovery, and rollback paths within scope.
4. Check naming, UX copy, contracts, and documentation for cross-task consistency.
5. Read the diff as a maintainer without conversation context.

Fix small in-scope issues directly. If polish reveals a different product direction or broad structural change, use the Product Replan Protocol.

## Completion

Complete only when every planned task is verified and no user decision remains open.

- Run the final whole-change verification sweep.
- Update `WORK_STATE.md` to `complete` only for stateful modes.
- Summarize the user-visible outcome, files changed, mode, topology, and child-agent use.
- Report execution evidence: what ran and what was observed.
- Report real-world verification and the exact Delivery truth statement.
- Report remaining risks, skipped checks, deferred items, and any experiment result.
- Leave planned inspection processes running unless doing so would be unsafe, costly, resource-heavy, or noisy; report URL, port, PID, or session, or provide the restart command.
- End with the Landing Checklist.

### Landing Checklist

Include every item or explicitly state `无`:

```text
落地清单

环境变量 / 配置变更：
  - ... 或 无

迁移 / 初始化命令：
  - ... 或 无

启动 / 重启步骤：
  - ... 或 无需重启

运行中进程：
  - URL、端口、PID、session，或 无

验收动作：
  - 用户现在如何确认结果

已知限制：
  - 未验证条件、环境差异或 无

结论：
  "$work 完成后即可直接使用" 或 "需要完成以上步骤后方可使用"
```
