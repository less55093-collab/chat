---
name: work
description: "Execute a confirmed $chat plan after explicit $work invocation. Use $chat's execution-mode decision: simple-main for small tasks handled directly by the main agent without WORK_STATE.md or child agents; state-main for resumable multi-step work handled by the main agent with WORK_STATE.md; delegated-state for larger work that uses WORK_STATE.md plus child-agent implementation and main-agent verification. Delegation and state tracking are the default for non-trivial work: simple-main requires affirmative evidence of smallness, and mode escalation triggers are hard thresholds, not preferences. Every completion must include a Verification Ledger mapping each acceptance criterion to an executed command and its raw output. Do not invent a new plan; consume the confirmed task capsules and verification criteria. For research-backed or tool-like work, enforce the handoff's reuse decision and do not silently rebuild functionality that an adopted source is supposed to provide."
---

# Work

## Overview

Use this skill to execute an already confirmed implementation plan. `$work` does not invent or materially reshape the plan; it consumes `$chat`'s execution-mode decision, task capsules, and verification criteria.

For tool-like or research-backed work, `$work` must also consume the reuse decision. If the handoff says to directly use, wrap, integrate, fork, vendor, or call an adopted source, implementation must center on that adoption path. `$work` must not replace the adopted source with a fresh local implementation unless the handoff explicitly includes a Custom Build Justification and a custom-code boundary that allows it.

Execution modes:

- `simple-main`: the main agent implements and verifies directly. Do not create `WORK_STATE.md`. Do not spawn an implementation child agent; the read-only Independent Review agent is still required before completion.
- `state-main`: create or update root `WORK_STATE.md`; the main agent implements each task and verifies transitions.
- `delegated-state`: create or update root `WORK_STATE.md`; assign tasks to child agents — one at a time for dependent tasks, in parallel batches for independent tasks with disjoint write scopes — while the main agent owns scope, file-access decisions, diff review, verification, and final completion evidence.

Plan topologies:

- `linear`: execute tasks in order.
- `branched`: execute shared prerequisite tasks first, then try planned branch candidates at the branch point. If a branch fails its defined verification and can be safely rolled back, roll back only that branch's changes and try the next branch.

The shared `$chat -> $work` handoff contract lives in root `TASK_CAPSULE_SCHEMA.md`. `$work` consumes plan and task capsules from that schema; it does not redefine the interface or silently expand the plan.

For real-environment-sensitive work, `$work` also consumes the handoff's real-world readiness fields. It must distinguish checks the agent can run alone from user-assisted checks, real-environment checks, and simulated-only or not-verified gaps. `$work` must not claim ready-to-use delivery when the plan only supports local or simulated verification.

## Hard Rules

These few rules outrank everything else in this file. If context pressure ever forces prioritization, keep these:

1. **Execute, don't infer.** Any change with a runtime surface must be actually run at least once before it is called done. Static checks never substitute.
2. **Evidence or it didn't happen.** Every acceptance criterion gets a row in the Verification Ledger with the command actually run and an excerpt of its raw output. A criterion without an output excerpt is unverified.
3. **No self-approval.** The context that wrote the code never solely approves it. In `delegated-state` the main agent verifies the child; in `simple-main` and `state-main` an independent read-only review agent inspects the diff and evidence before completion.
4. **Delegation is the default for non-trivial work.** `simple-main` must be justified by affirmative smallness evidence; when in doubt, escalate the mode, never downgrade it.
5. **Escalate in place when reality outgrows the plan.** If hard thresholds are crossed mid-execution, upgrade the execution mode immediately instead of finishing in a mode that no longer fits.
6. **Truthful completion.** If any check was skipped, downgraded, or only simulated, the completion summary says so explicitly. "Blocked" and "limited delivery" are acceptable outcomes; a false "done" is not.

## Operating Contract

- Run only after the user explicitly invokes `$work`.
- Require a confirmed plan or task capsule from `$chat`, following `TASK_CAPSULE_SCHEMA.md` when available and including execution mode when available.
- Require a plan quality check from `$chat` for complex, stateful, branched, tool-like, or research-backed work. If it is missing or obviously weak, stop before editing and ask for a corrected `$chat` or `$chat-deep` handoff.
- Require real-world readiness fields for complex, user-facing workflow, auth, permission, payment, external API, production-data, device, browser-session, deployment, or third-party integration work. Missing readiness conditions, verification levels, user-assisted verification requests, or Delivery truth statement are critical handoff gaps.
- For tool-like or research-backed work, require reuse fields from `TASK_CAPSULE_SCHEMA.md`: reuse decision, adopted source, adoption path, custom-code boundary, and Custom Build Justification when custom work duplicates candidate functionality.
- If the plan says `direct use`, `wrap/integrate`, `fork/adapt`, `vendor/template import`, or `API integration`, do not rewrite the adopted source's core capability locally. Local code should stay inside the stated glue, adapter, configuration, tests, UX integration, or extension boundary.
- If the task capsules rebuild functionality that the adopted source is meant to provide, stop as blocked and ask for a corrected `$chat-deep` or `$chat` handoff.
- If realistic verification requires user-provided access, data, device state, browser session, deployment target, or external service configuration that was not collected in `$chat`, stop as blocked before editing or before claiming completion. Ask for a corrected handoff or explicit confirmation that delivery will be simulated-only or pending user verification.
- If execution mode is missing, classify it yourself using the Execution Mode Rules, including the hard escalation triggers. Default upward when in doubt: prefer `state-main` over `simple-main`, and `delegated-state` when tasks are separable. Record the classification and its reason.
- Do not create `WORK_STATE.md` for `simple-main`.
- Create or update root `WORK_STATE.md` only for `state-main` or `delegated-state`.
- Re-check the hard escalation triggers whenever the active task's real scope becomes visible. Escalate the execution mode in place when a trigger fires; never finish a task in a mode its real scope has outgrown.
- Execute one active task at a time by default. In `delegated-state`, tasks with no dependency relationship and disjoint write scopes may run as parallel child agents; the main agent still verifies each result individually before marking it done.
- For branched plans, execute only one branch candidate at a time.
- Do not continue past a branch point until one branch passes verification and main-agent review.
- Do not improvise unplanned branches. If all planned branches fail, stop as blocked and report evidence.
- Assign implementation child agents only in `delegated-state`. Read-only Independent Review agents are used in every mode.
- Preserve user changes. Inspect worktree status and relevant diffs before editing or integrating child changes. Never revert unrelated changes.
- Roll back only changes made for the current failed branch. Never use broad destructive commands such as `git reset --hard` or `git checkout -- .` to abandon a branch.
- Do not make destructive changes, rewrite unrelated areas, or expand scope beyond the active task without user confirmation.
- Do not let a child agent approve its own work. The main agent must verify the diff and run or inspect the relevant checks.
- Do not let the main agent solely approve its own implementation either. In `simple-main` and `state-main`, before completion, spawn one read-only Independent Review agent that inspects the diff, acceptance criteria, and verification evidence, and returns pass or fail with reasons. See Independent Review.
- Before editing, run an implementation pressure test: identify the task's most fragile assumptions, the evidence that would prove them false, and the focused verification that should catch those failures.
- Before marking a task complete, run a main-verification pressure check: inspect whether the diff violates task scope, reuse boundaries, user-change preservation, rollback assumptions, or the planned verification evidence.
- Treat `ready -> assigned -> implementing` as administrative transitions when state is in use. They require a recorded state update but not diff/test verification.
- Treat `self_check -> main_verify -> done` as verification-gated transitions when state is in use. The main agent must inspect the diff and run or review focused checks before marking a task `done` or activating the next task.

## Delivery Quality Bar

"Complete" means the code is genuinely usable, not merely written. Before `$work` may claim completion, all of the following must hold:

- **Actually executed**: the changed behavior has been run and observed working — run the command, start the app, hit the endpoint, drive the flow. Static checks alone (typecheck, lint, diff reading) never prove usability for code with a runtime surface.
- **Evidence per criterion**: every acceptance criterion has concrete evidence — command output, test result, or observed behavior. "Should work" and "looks correct" are not evidence.
- **No placeholders**: no TODO/FIXME left as a substitute for planned work, no stubbed functions pretending to be implemented, no hardcoded demo values where real logic was planned.
- **Error paths behave**: expected failure cases within the plan's scope — bad input, missing config, empty data — fail gracefully instead of crashing.
- **Codebase consistency**: naming, structure, and idioms match the surrounding code; no leftover debug prints, commented-out blocks, or unused imports introduced by this change.

If any of these cannot be satisfied, the work is not complete. Report it as blocked or as an explicitly limited delivery with the gap named in the Delivery truth statement — never as done.

## Verification Ledger

The Verification Ledger is the mandatory evidence artifact of every `$work` completion, in every execution mode. It converts "I verified it" from a narrative claim into a checkable product.

Rules:

- One row per acceptance criterion — every whole-change criterion and every task-level criterion of completed tasks.
- Each row records the exact command or action actually executed, an excerpt of its raw output (the decisive lines, not a paraphrase), and a verdict.
- A row without a raw output excerpt is `unverified`, no matter how confident the narrative is. "Should work", "looks correct", and "tests should pass" are not output.
- Rows that require user assistance or a real environment that was not available record verdict `pending-user` or `not-verified` with the reason — never a silent pass.
- The ledger goes verbatim into the completion summary, using this exact format:

```text
验证台账

| # | 验收标准 | 执行的命令/动作 | 关键输出摘录 | 结论 |
|---|---------|---------------|-------------|------|
| 1 | ... | `command actually run` | `decisive output lines` | pass / fail / pending-user / not-verified(原因) |
```

For English users, use the heading `Verification Ledger` with the same columns. Any `fail` row means the work is not complete. Any `pending-user` or `not-verified` row must be reflected in the Delivery truth statement and the Landing Checklist's known-limits section.

## Independent Review

The context that wrote the code must not solely approve it. Confirmation bias makes self-verification structurally weak, so every execution mode ends with a review by a context that did not write the change:

- `delegated-state`: the main agent already reviews child work; that satisfies this requirement for child-implemented tasks.
- `simple-main` and `state-main`: before the completion summary, spawn one read-only Independent Review child agent.

The Independent Review agent receives only: the diff (or changed file list), the acceptance criteria, the non-goals and allowed write scope, and the draft Verification Ledger. It must not receive the main agent's reasoning about why the work is correct. Its brief:

```text
You are a read-only reviewer. You did not write this change and must not edit anything.

Given the diff, acceptance criteria, scope boundaries, and Verification Ledger below, answer:
1. Does the diff stay inside the allowed write scope and respect the non-goals?
2. Does every acceptance criterion have a ledger row with a real command and raw output excerpt?
3. Does the evidence actually prove the criterion, or only something adjacent to it?
4. What is the most likely way this change is broken despite the passing checks?

Return: pass or fail, plus reasons. Fail on any unproven criterion, scope violation, or evidence that does not match its claim.
```

If the reviewer returns fail, fix the issue or the evidence gap and re-run the review. If the environment genuinely cannot spawn a child agent, record that limitation in the completion summary and perform the review checklist manually as a distinct, final pass — this is the fallback, not the default.

## Proactive Blocker Surfacing

If executing the active task reveals that an important assumption from `$chat` or `$chat-deep` is now proven wrong by actual code, runtime behavior, or discovered constraints, stop immediately rather than silently adapting around the conflict.

Surface the conflict before continuing:

```text
执行过程中发现了一个在规划阶段没有预见到的问题：[X]。
这影响了 [具体任务或假设]。
可选方向：
- A: [option A 和 tradeoff]
- B: [option B 和 tradeoff]
请告诉我如何继续，我不会自行决定这个方向。
```

Do not silently work around the conflict by making a smaller-scope local fix without declaring the scope change. Do not guess which direction the user would prefer. Stop, surface, and wait for direction. Record the conflict and the user's decision in `WORK_STATE.md` when a state file exists.

This rule applies to any assumption that, if wrong, would change the plan's approach, scope, or verification shape — not to minor implementation details within the agreed scope.

## Git Safety Gate

After confirming the user explicitly invoked `$work`, the first tool action must be checking whether the workspace is inside a git worktree.

1. Run `git rev-parse --is-inside-work-tree`.
2. If the workspace is not a git repository, run `git init` at the workspace root before any implementation edit, dependency change, generated file update, `WORK_STATE.md` write, or child-agent assignment.
3. After initializing or confirming git, run `git status --short` and use that status as the pre-edit baseline for preserving user changes.
4. If `git init` was performed, mention it in the final summary and record it in `WORK_STATE.md` when a state file exists.
5. Do not create commits, stage files, rewrite history, or run destructive rollback commands unless the user explicitly asked for that git action.
6. If git is unavailable or initialization fails, stop before editing and ask the user how to proceed.

## Startup Gate

Before editing implementation files:

1. Confirm the user explicitly invoked `$work`.
2. Run the Git Safety Gate.
3. Confirm a `$chat` plan exists, or that the user supplied an equivalent atomic task with acceptance criteria.
4. Identify execution mode: `simple-main`, `state-main`, or `delegated-state`. Check the handoff's choice against the hard escalation triggers in Execution Mode Rules; if a trigger contradicts the handoff, escalate and record why.
5. Identify plan topology: `linear` or `branched`. If missing, treat the plan as `linear` unless it explicitly describes fallback branches.
6. Confirm the plan and active task contain the required capsule fields from `TASK_CAPSULE_SCHEMA.md`.
7. For complex, stateful, branched, tool-like, or research-backed work, confirm the plan quality check covers requirement coverage, alternative review, failure preview, verification map, and task capsule integrity.
8. For complex or real-environment-sensitive work, confirm real-world readiness conditions, verification levels, user-assisted verification requests, and Delivery truth statement. If they are missing, stop as blocked and ask for a corrected `$chat` handoff.
9. For the active task, confirm real-world prerequisites, verification level, user assistance required, and delivery limitation if skipped whenever the task touches auth, permissions, payments, external APIs, production-like data, browser sessions, devices, deployment, or third-party services.
10. For tool-like or research-backed work, confirm reuse decision, adopted source, adoption path, custom-code boundary, and any Custom Build Justification required by `TASK_CAPSULE_SCHEMA.md`.
11. Compare the reuse decision against the active task's exact work. If the task asks for a local rebuild of adopted-source functionality without explicit justification, stop before editing.
12. For a branched plan, confirm each branch has the branch metadata required by `TASK_CAPSULE_SCHEMA.md`, including success criteria, failure criteria, branch-local write scope, rollback boundary, and convergence point.
13. Inspect relevant diffs so user-owned changes are preserved.
14. Run the implementation pressure test and decide what focused verification would falsify the riskiest assumption, including any real-world verification gap.
15. For `state-main` and `delegated-state`, create or refresh root `WORK_STATE.md` with task IDs, branch topology when relevant, statuses, state rules, active task, file-access log, and transition log.
16. For `simple-main`, skip `WORK_STATE.md` and proceed with a compact main-agent execution loop.
17. Identify the final whole-change verification commands, user-assisted checks, real-environment checks, and any simulated-only delivery limits.

If critical task boundaries are missing, do not improvise a large implementation. Ask the user to return to `$chat` or provide the missing task details.

## Execution Mode Rules

Delegation and state tracking are the default posture for non-trivial work. The burden of proof sits on choosing `simple-main`, not on escalating away from it.

### Hard escalation triggers

If any of the following holds, `simple-main` is not allowed regardless of how simple the task feels:

- the plan contains 3 or more task capsules
- the expected write scope spans 3 or more files, or any file count is "unknown, inspect first"
- the plan topology is `branched`
- the work touches auth, permissions, payments, migrations, external APIs, deployment, or production-like data
- the work is tool-like or research-backed with a reuse decision to enforce
- the handoff names resumability, interruption risk, or multi-session execution as a concern

If any of the following holds, prefer `delegated-state` over `state-main`:

- 2 or more tasks have disjoint write scopes and no mutual dependency
- a task's implementation benefits from isolation from the main conversation context (large file churn, noisy exploration, risky refactor)
- the plan has 5 or more task capsules

### Choosing `simple-main`

`simple-main` requires affirmative evidence of smallness — all of the following, not "most":

- exactly one task, or a tiny set of tightly coupled edits
- write scope of one or two known files
- low-risk and easily reversible
- verification is a simple read, parse, lint, diff, or focused command
- none of the hard escalation triggers above apply

When the handoff says `simple-main` but a hard trigger applies, do not silently comply: escalate the mode, record the escalation and its trigger in `WORK_STATE.md`, and mention it in the completion summary.

### Choosing `state-main`

Use `state-main` when escalation triggers rule out `simple-main` but delegation adds no value:

- several dependent tasks need resumability
- tasks share overlapping write scopes that make parallel child agents unsafe
- the main agent can implement more safely than a child

If the handoff chose `delegated-state`, downgrading to `state-main` requires a recorded reason in `WORK_STATE.md` (for example: tasks turned out to be inseparable, or child-agent tooling is unavailable). Never downgrade merely because delegation feels slower or less convenient.

### Choosing `delegated-state`

Use `delegated-state` when tasks are separable:

- tasks have clear ownership and can be handed to a child
- implementation benefits from isolation or independent self-check
- independent tasks can run as parallel child agents (see Parallel Delegation)

### Runtime mode escalation

Mode classification is not fixed at startup. Re-check the hard triggers whenever the active task's real scope becomes visible. Escalate in place when:

- actual files touched exceed the `simple-main` bound (3+ files) → escalate to `state-main`: create `WORK_STATE.md` retroactively, recording work already done as completed tasks
- tasks begin splitting into separable sub-tasks with disjoint scopes → escalate to `delegated-state`
- an interruption, blocker, or user round-trip makes resumability matter → escalate to at least `state-main`

Escalation is cheap and always allowed. De-escalation mid-run is not allowed without user confirmation. Record every escalation with its trigger in `WORK_STATE.md` and the completion summary. Returning to `$chat` remains the right path only when the *plan itself* no longer fits reality (see Proactive Blocker Surfacing); a mode misfit alone is fixed by escalating, not by blocking.

## Simple Main-Agent Loop

Use this loop for `simple-main`:

1. Restate the active task and the affirmative smallness evidence that justifies skipping `WORK_STATE.md`. Confirm no hard escalation trigger applies.
2. Inspect relevant files and current diffs.
3. Run a brief implementation pressure test: fragile assumption, likely failure mode, and verification that should catch it.
4. Implement only the active task.
5. Run focused verification and record each acceptance criterion's command and raw output into the draft Verification Ledger.
6. Re-check the hard escalation triggers against what was actually touched; escalate to `state-main` if the real scope outgrew the classification.
7. Inspect the diff with the main-verification pressure check.
8. Fix any failures locally and re-run verification.
9. Run the Independent Review with a read-only child agent.
10. Summarize changed files, the Verification Ledger, the review verdict, and any residual risk.

Do not spawn an implementation child agent in this mode. The read-only Independent Review agent is required, not optional.

## WORK_STATE.md Format

Use root `WORK_STATE.md` only for `state-main` or `delegated-state`, unless the user confirmed a different path. Keep it concise and update it at every state transition.

Minimum sections:

- `Status`: `planned`, `in_progress`, `blocked`, or `complete`
- `Current task`
- `Rules`
- `State Machine`
- `Branch Plan`, only when topology is `branched`
- `Tasks`
- `Active Task`
- `File Access Requests`
- `Transition Log`

Default transitions:

```text
pending -> ready -> assigned -> implementing -> self_check -> main_verify -> done
pending -> blocked
main_verify -> needs_fix -> assigned
done -> ready(next task)
branch_ready -> branch_attempt -> branch_verify -> branch_done
branch_verify -> branch_failed -> rollback_branch -> branch_ready(next branch)
branch_failed(all branches) -> blocked
```

## Task Capsule Requirements

Each active task must follow the task capsule fields in root `TASK_CAPSULE_SCHEMA.md`.

For `simple-main`, `$work` may infer a missing minor field only when the task is clearly small, low-risk, and the inference is the smallest safe value. Report the inference in the final summary.

For tool-like or research-backed work, reuse fields are critical fields. Missing reuse decision, adopted source, adoption path, task reuse source, adoption action, or custom-code boundary blocks execution until supplied. Missing Custom Build Justification blocks execution when the plan asks for custom code that overlaps candidate or adopted-source functionality.

For `state-main` and `delegated-state`, missing critical fields block execution until they are supplied. Critical fields include task ID, purpose, exact work, allowed read/write scope, non-goals, acceptance criteria, focused verification, dependencies, plan quality check, reuse fields when applicable, and rollback or compatibility notes when relevant.

For complex or real-environment-sensitive work, real-world readiness fields are also critical. Missing real-world readiness conditions, verification levels, user-assisted verification requests, Delivery truth statement, task real-world prerequisites, verification level, user assistance required, or delivery limitation if skipped blocks execution until supplied or explicitly downgraded by the user.

For `delegated-state`, child-agent context, hidden context, and the file access rule are required before assignment.

For branch points, branch metadata from `TASK_CAPSULE_SCHEMA.md` is required before any branch attempt. If success criteria, failure criteria, branch-local write scope, rollback boundary, or convergence point are missing, stop before editing.

## Branched Plan Loop

Use this loop when plan topology is `branched`.

1. Complete all shared prerequisite tasks before the branch point.
2. At the branch point, record the branch order and branch metadata in `WORK_STATE.md` when state is in use.
3. Before attempting a branch, capture a checkpoint:
   - current git status
   - current diff summary
   - files in the branch's allowed write scope
   - any user-owned or pre-existing changes in those files
4. Attempt only the active branch.
5. Run the branch's focused verification and review loop.
6. If the branch passes, mark the branch selected, record why it passed, and continue from the convergence point.
7. If the branch fails, decide whether rollback is safe:
   - safe: all changes are branch-local and do not overlap user-owned changes
   - unsafe: rollback would touch user-owned changes, migrations, external state, generated assets that cannot be recreated, or files outside the branch rollback boundary
8. If rollback is safe, roll back only the failed branch's own changes and try the next planned branch.
9. If rollback is unsafe, stop and ask the user before reverting anything.
10. If all planned branches fail, stop as blocked with evidence. Do not create a new branch path without user confirmation.

Rollback must be precise. Prefer applying a reverse patch for the branch-local diff or manually undoing only the branch-local edits. Do not use broad repository resets.

## Branch Review Rules

For each branch attempt, the normal verification gate still applies:

- run focused verification for that branch
- use child-agent review in `delegated-state` when available
- inspect the diff before accepting or rolling back
- record failure evidence before moving to the next branch

A branch is considered failed only when it meets the plan's explicit failure criteria or cannot satisfy its success criteria after a reasonable repair loop. Do not abandon a branch just because implementation is inconvenient.

## State-Main Loop

Use this loop for `state-main`:

1. Update `WORK_STATE.md`: task `ready -> implementing`.
2. Re-check any reuse source, adoption action, and custom-code boundary on the active task before editing.
3. Run the implementation pressure test for the active task and record any meaningful risk in `WORK_STATE.md`.
4. Implement only the active task.
5. Run focused verification and record the task's acceptance criteria, commands, and raw output excerpts into the draft Verification Ledger.
6. Update `WORK_STATE.md`: task `implementing -> main_verify`.
7. Inspect the diff and verification output with the main-verification pressure check, including whether the diff stays inside the reuse boundary. Re-check the hard escalation triggers; escalate to `delegated-state` if tasks became separable.
8. If verification passes, mark task `done`, update transition log, and activate the next unblocked task.
9. If verification fails, mark `needs_fix`, fix locally, and repeat verification.

After all tasks are done and before the completion summary, run the Independent Review with a read-only child agent over the whole change.

## Delegated-State Loop

Use this loop for `delegated-state`:

1. Update `WORK_STATE.md`: task `ready -> assigned`.
2. Build a child-agent brief from the task capsule.
3. Assign the task to one child agent. The child may edit only the allowed write scope and inspect only the allowed read scope.
4. Update `WORK_STATE.md`: task `assigned -> implementing`.
5. While the child works, avoid overlapping edits in the same write scope.
6. When the child reports completion, require a self-check summary: files changed, checks run, risks, and any file access requests made.
7. Update `WORK_STATE.md`: task `implementing -> self_check -> main_verify`.
8. Main agent inspects the diff and runs or reviews focused verification with the main-verification pressure check, recording the task's ledger rows with real commands and raw output excerpts.
9. If verification passes, mark task `done`, update transition log, and activate the next unblocked task.
10. If verification fails, summarize the failure, mark `needs_fix`, and send the same child a repair brief or perform the smallest safe local fix if delegation is unavailable.

Do not continue to later tasks while the current task has failing checks, unresolved diff concerns, or unclear ownership. Parallel-running tasks under Parallel Delegation are the one exception: they were started together precisely because they have no dependency or scope overlap, and each still passes main verification individually.

## Parallel Delegation

In `delegated-state`, delegation should also buy speed, not only isolation. Dispatch multiple child agents at once when all of the following hold for every task in the batch:

- no task in the batch depends on another task in the batch
- write scopes are fully disjoint — no shared files, no shared generated artifacts
- none of the tasks is a branch attempt (branches always run one at a time)
- `WORK_STATE.md` records each task's `assigned` state and its batch membership before dispatch

Rules while a batch is in flight:

- The main agent makes no edits inside any batch task's write scope.
- File Access Requests from one child that touch another batch task's write scope are denied or deferred until that task completes.
- Each child's result goes through the full `self_check -> main_verify` gate individually. A batch is never verified "as a whole".
- If two children's changes conflict despite disjoint declared scopes, treat it as a scope-declaration failure: stop the batch, resolve ownership, and record the correction in `WORK_STATE.md`.

Batch size should follow the natural dependency structure of the plan — do not force unrelated tasks together, and do not serialize independent tasks out of habit.

## Child Agent Brief

Use this shape only in `delegated-state`:

```text
Implement only Task T-XXX.

You are not alone in the codebase. Preserve existing user and agent changes. Do not revert unrelated work.

Purpose:
...

Allowed read:
...

Allowed write:
...

Context provided:
...

Hidden unless requested:
...

Non-goals:
...

Acceptance criteria:
...

Focused verification:
...

Implementation pressure test:
...

Reuse source:
...

Adoption action:
...

Custom-code boundary:
...

File access rule:
You may inspect files inside Allowed read. For anything else, stop and request access using the File Access Request format. Do not read or modify outside the allowed scope without approval.

Report:
- files changed
- checks run and results
- risks or blockers
- file access requests
```

## File Access Requests

Use this protocol only in `delegated-state`.

A child agent must request access before reading or modifying files outside the allowed scope.

Request format:

```text
File Access Request:
- Requested file/path:
- Why needed:
- What decision depends on it:
- Minimum useful scope: summary | excerpt | full file | expanded write scope
- Risk if not granted:
```

Main-agent decision options:

- `deny`: file is unrelated or would expand scope.
- `summarize`: main agent reads the file and gives a short summary.
- `excerpt`: main agent provides only the relevant function, type, config, or test snippet.
- `grant-read`: child may inspect the full file.
- `grant-write`: child may edit the file; update `WORK_STATE.md` allowed write scope first.

Prefer the smallest disclosure that lets the child finish the active task. Record every request and decision in `WORK_STATE.md`.

## Main Verification

The main agent must verify every task before it is considered complete.

Use the lightest check that proves the task — but "lightest" never means "static only" for code with a runtime surface. If the change affects executable behavior, verification must include actually executing that behavior at least once:

- manual diff review for documentation-only changes
- unit tests for pure logic
- integration tests for APIs, persistence, or cross-module behavior
- e2e/manual browser checks for user-facing workflows
- typecheck/lint when typed or shared contracts changed — as a supplement to execution, never a substitute
- security review when auth, permissions, secrets, payments, or user-controlled input changed
- real-world or user-assisted verification when behavior depends on accounts, roles, permissions, external APIs, production-like data, devices, browser sessions, deployments, callback URLs, or third-party service settings
- reuse-boundary review when the task adopts an external project, package, API, CLI, MCP server, plugin, fork, or template

Execution evidence rule: for any task that changes runtime behavior, the verification record must show the behavior was exercised — a test that runs the new code path, a command invocation with its output, a server response, or an observed UI state. Every piece of evidence lands as a Verification Ledger row: command, raw output excerpt, verdict. If execution is genuinely impossible in the current environment, name that as a delivery limitation instead of quietly substituting a weaker check.

Read verification output before claiming success. If a command cannot run, explain why and run the strongest narrower check available. Record the limitation in `WORK_STATE.md` only when a state file exists.

For real-world verification review, inspect the handoff and final evidence and confirm:

- Agent-run checks, user-assisted checks, real-environment checks, and not-verified items are separated.
- Any needed test account, sandbox credential, browser session, real device, production-like data, deployment target, callback URL, or external service configuration was either provided and tested or explicitly listed as not verified.
- The final summary's Delivery truth statement matches the evidence. Do not say the feature is ready for actual use if only local, mocked, or simulated checks passed.

For reuse-boundary review, inspect the diff and confirm:

- The adopted source is installed, invoked, wrapped, forked, vendored, or integrated as planned.
- Local code stays within the handoff's custom-code boundary.
- No substantial reimplementation of adopted-source functionality was added unless the Custom Build Justification explicitly allowed it.
- Verification exercises the adopted integration, not only locally rewritten fallback behavior.

For the main-verification pressure check, inspect the diff and verification evidence and ask:

- What assumption would make this implementation wrong even if the command passed?
- Did the change stay inside the active task's allowed write scope and non-goals?
- Did it preserve user-owned changes and avoid broad rollback assumptions?
- Did verification exercise the riskiest behavior rather than only the easiest path?
- Did any real-world verification requirement get silently downgraded to a local or simulated check?
- Are any rejected or unresolved assumptions from `$chat` or `$chat-deep` still relevant to this task?

## Polish Pass

After all tasks pass verification and before the completion summary, run one whole-change polish pass. Task-level verification proves each piece works; the polish pass proves the pieces form a clean, finished whole.

Review the full diff once more with a reviewer's eye:

1. **Cross-task coherence**: do the tasks fit together — consistent naming across files, no duplicated logic introduced by separate tasks, no integration seams where two tasks meet but were never exercised together? Run the end-to-end flow once across the whole change, not only per-task checks.
2. **Cleanup**: remove debug output, dead code, unused imports, stray files, and commented-out experiments introduced during implementation.
3. **Edge sweep**: walk the main user flow once and deliberately try the obvious wrong inputs and empty states within scope. Fix what breaks.
4. **Reading test**: would a maintainer reading this diff cold understand it without the conversation context? If a change needs the chat history to make sense, improve the code or add the one comment that carries the constraint.

Fix small issues found here directly — polish is part of the work, not new scope. If the polish pass reveals a structural problem that requires changing the approach, that is a Proactive Blocker Surfacing case: stop and surface it instead of silently reworking.

The polish pass is mandatory for every execution mode. For `simple-main` it may take one minute; for larger modes it must cover the whole change surface.

## Completion

When all tasks are complete:

- run the final whole-change verification sweep identified at startup
- run the Polish Pass and confirm the Delivery Quality Bar holds for the whole change
- run the Independent Review (or confirm main-agent review of all child work in `delegated-state`)
- update `WORK_STATE.md` status to `complete` only if a state file exists for this run
- summarize changed files
- summarize execution mode, whether it was escalated at runtime and why, and whether child agents were used (including parallel batches)
- summarize plan topology and, for branched plans, which branch was selected or why all branches failed
- include the full Verification Ledger — every acceptance criterion with its executed command, raw output excerpt, and verdict
- state the Independent Review verdict and what it flagged, if anything
- summarize real-world verification result and the Delivery truth statement
- note remaining risks, skipped checks, or deferred items
- confirm that every planned task passed verification
- produce a **Landing Checklist** as the final section of the completion summary

The completion summary has a checkable structure. If `work/scripts/check_completion.py` is available (in this repo or the installed skill directory), write the summary to a temp file and run the script against it before presenting it to the user:

```bash
python3 work/scripts/check_completion.py /tmp/completion_summary.md
```

The script verifies the structural contract: a Verification Ledger with output excerpts and verdicts for every row, an Independent Review verdict, a Delivery truth statement, and a Landing Checklist with a conclusion line. Fix any reported gap before presenting the summary. If the script is unavailable, apply the same checks manually.

### Landing Checklist

The Landing Checklist answers one question: "What does the user need to do right now to actually use what was just built?"

Include each of the following, or explicitly state "none" for items that do not apply:

```text
落地清单

环境变量 / 配置变更：
  - （例：在 .env 里加 FEATURE_FLAG=true）或 无

迁移 / 初始化命令：
  - （例：npm run db:migrate）或 无

启动 / 重启步骤：
  - （例：重启 dev server：npm run dev）或 无需重启

验收动作：
  - 怎么确认这个功能在工作？（例：打开 /settings 页面，应该看到 X）

已知限制：
  - 还有哪些条件没有被验证（环境差异、真实账号、生产数据等）

结论：
  "$work 完成后即可直接使用" 或 "需要完成以上步骤后方可使用"
```

Do not skip the Landing Checklist for any execution mode. For `simple-main`, it may be short. For `state-main` or `delegated-state`, it must cover the full change surface.
