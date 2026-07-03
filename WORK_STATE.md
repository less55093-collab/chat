# Work State

Status: complete
Current task: none
Last updated: 2026-07-03

## Rules

- This file is the source of truth for the active `$work` execution.
- Only `$work` creates or updates this file after the user explicitly invokes `$work`.
- Each task must pass main-agent verification before moving to `done`.
- Preserve user changes. The pre-edit `git status --short` baseline was clean.
- The implementation must strengthen real-world verification across `$chat`, `TASK_CAPSULE_SCHEMA.md`, `$work`, README, and the installed skill copies.

## State Machine

`pending -> ready -> implementing -> main_verify -> done`

`main_verify -> needs_fix -> implementing`

`pending -> blocked`

`done -> ready(next task)`

## Tasks

| ID | Status | Task | Depends On | Allowed Read | Allowed Write | Verification |
| --- | --- | --- | --- | --- | --- | --- |
| T-001 | done | Define real-world verification protocol in the capsule schema | none | `TASK_CAPSULE_SCHEMA.md`, `SKILL.md`, `work/SKILL.md` | `TASK_CAPSULE_SCHEMA.md` | `rg "real-world|user-assisted|Verification levels|Delivery truth" TASK_CAPSULE_SCHEMA.md` plus manual schema review |
| T-002 | done | Strengthen `$chat` discovery and handoff rules | T-001 | `SKILL.md`, `TASK_CAPSULE_SCHEMA.md` | `SKILL.md` | `rg "real-world|test account|user-assisted|verification levels" SKILL.md` plus manual gate review |
| T-003 | done | Strengthen `$work` startup and verification refusal rules | T-002 | `work/SKILL.md`, `TASK_CAPSULE_SCHEMA.md` | `work/SKILL.md` | `rg "real-world|user-assisted|blocked|Delivery truth" work/SKILL.md` plus manual startup-gate review |
| T-004 | done | Update README and sync installed skill copies | T-003 | `README.md`, root skill files, `/Users/th/.codex/skills/chat/**`, `/Users/th/.codex/skills/work/**` | `README.md`, `/Users/th/.codex/skills/chat/**`, `/Users/th/.codex/skills/work/SKILL.md` | README keyword scan and `cmp`/`diff` against installed files |

## Active Task

### Complete

Purpose:
All planned tasks are complete. The `$chat -> $work` protocol now requires real-world readiness and delivery truth tracking for complex or real-environment-sensitive work.

Allowed read:
- `SKILL.md`
- `work/SKILL.md`
- `TASK_CAPSULE_SCHEMA.md`
- `README.md`
- `/Users/th/.codex/skills/chat/**`

Allowed write:
- `README.md`
- `/Users/th/.codex/skills/chat/SKILL.md`
- `/Users/th/.codex/skills/chat/TASK_CAPSULE_SCHEMA.md`
- `/Users/th/.codex/skills/chat/README.md`
- `/Users/th/.codex/skills/chat/work/SKILL.md`
- `/Users/th/.codex/skills/work/SKILL.md`

Non-goals:
- Do not modify unrelated skills or generated runtime files.
- Do not add runtime code or external dependencies.

Acceptance Criteria:
- README explains the real-world verification contract at a user-facing level.
- Installed `$chat` files match the repository versions for `SKILL.md`, `TASK_CAPSULE_SCHEMA.md`, `README.md`, and `work/SKILL.md`; the standalone installed `$work` copy also matches `work/SKILL.md`.
- Final verification confirms the whole protocol chain exists across schema, `$chat`, and `$work`.

Focused Verification:
- `rg "真实环境|真实验收|测试账号|交付真实性|user-assisted|real-world" README.md SKILL.md TASK_CAPSULE_SCHEMA.md work/SKILL.md`
- `cmp` repository files against installed copies.
- `git diff --check`
- `git diff --stat`

Implementation Pressure Test:
- Fragile assumption: updating the repository is enough for the currently installed skill.
- Likely failure mode: future threads still use the old installed copy.
- Verification that catches it: compare installed files against repository files after sync.

Verification Result:
- Keyword scans passed across repository and installed behavior files.
- `cmp` passed for `SKILL.md`, `TASK_CAPSULE_SCHEMA.md`, `README.md`, nested `work/SKILL.md`, and standalone installed `work/SKILL.md`.
- `git diff --check` passed.
- `git diff --stat` showed only the expected project files: `README.md`, `SKILL.md`, `TASK_CAPSULE_SCHEMA.md`, `WORK_STATE.md`, and `work/SKILL.md`.

## File Access Requests

None.

## Transition Log

- 2026-07-03: Explicit `$work` invocation received.
- 2026-07-03: Git safety gate passed; repository is a git worktree and pre-edit status was clean.
- 2026-07-03: Work status `complete -> in_progress`.
- 2026-07-03: T-001 `pending -> ready -> implementing`.
- 2026-07-03: T-001 `implementing -> main_verify -> done`; schema keyword scan and manual review passed.
- 2026-07-03: T-002 `pending -> ready -> implementing`.
- 2026-07-03: T-002 `implementing -> main_verify -> done`; `$chat` keyword scan and manual gate review passed.
- 2026-07-03: T-003 `pending -> ready -> implementing`.
- 2026-07-03: T-003 `implementing -> main_verify -> done`; `$work` keyword scan and startup-gate review passed.
- 2026-07-03: T-004 `pending -> ready -> implementing`.
- 2026-07-03: T-004 `implementing -> main_verify -> done`; README scan, installed-file `cmp`, and whole-change checks passed.
- 2026-07-03: Work status `in_progress -> complete`.
