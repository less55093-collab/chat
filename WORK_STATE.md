# Work State

Status: complete
Current task: none
Last updated: 2026-07-10

## Rules

- This file is the source of truth for the active `$work` execution.
- Execution mode is `state-main`; topology is `linear`; no child agents are used.
- Execute one task at a time and complete main-agent verification before activating the next task.
- Preserve user changes. The pre-edit `git status --short` baseline was clean.
- Capture the current installed-skill behavior before changing core skill instructions.
- Do not claim product-thinking improvement unless the candidate behavior beats the frozen baseline and all critical control checks pass.

## State Machine

`pending -> ready -> implementing -> main_verify -> done`

`implementing | main_verify -> needs_fix -> implementing`

`pending -> blocked`

`done -> ready(next task)`

## Tasks

| ID | Status | Task | Depends On | Allowed Write | Verification |
| --- | --- | --- | --- | --- | --- |
| T-001 | done | Build behavioral evals and freeze the current baseline | none | `evals/**`, `WORK_STATE.md` | Run isolated read-only baseline; review normalized outputs and scoring packet |
| T-002 | done | Refactor root `$chat` around the Product Excellence Loop | T-001 | `SKILL.md`, `agents/openai.yaml`, `WORK_STATE.md` | Skill validation, line-count budget, focused behavior smoke checks |
| T-003 | done | Add experiment capsules and product replan protocol | T-002 | `TASK_CAPSULE_SCHEMA.md`, `work/SKILL.md`, `work/agents/openai.yaml`, `WORK_STATE.md` | Schema/consumer consistency review and replan behavior scenario |
| T-004 | done | Align companion skills, metadata, and README | T-003 | `chat-deep/**`, `chat-explore/**`, `chat-init/**`, `README.md`, `WORK_STATE.md` | Cross-skill terminology and contradiction scans plus manual review |
| T-005 | done | Sync installed copies, rerun evals, iterate, and finish verification | T-004 | Planned repository skill files, `evals/results/**`, installed skill copies, `WORK_STATE.md` | Baseline/candidate comparison, `quick_validate.py`, `cmp`, `git diff --check` |

## Final Task Record

### T-005 - Sync installed copies, rerun evals, iterate, and finish verification

Purpose:
Prove that the revised suite changes actual model behavior, keep every discoverable installed layout synchronized, and finish only when the candidate clears the frozen quality gate.

Allowed read:
- All planned skill and metadata files, README, schema, eval harness, frozen scenarios and rubric, baseline results, installed skill copies, and generated candidate results.

Allowed write:
- Planned repository skill and metadata files when actual behavior requires refinement.
- `evals/results/**` for new candidate runs and manual scores.
- Installed copies under `~/.codex/skills/chat/**`, `~/.codex/skills/chat-deep/**`, `~/.codex/skills/chat-init/**`, `~/.codex/skills/chat-explore/**`, and `~/.codex/skills/work/**`.
- `WORK_STATE.md`

Non-goals:
- Do not alter frozen scenarios, rubric dimensions, baseline responses, or baseline scores to make the candidate pass.
- Do not replace semantic review with deterministic keyword checks.
- Do not claim stable model behavior from one run beyond the documented evaluation limits.
- Do not stage, commit, push, or change unrelated installed skills.

Acceptance Criteria:
- Repository skill files and all present canonical and nested installed copies compare byte-for-byte.
- Smoke and full candidate suites complete without failed runs, dirty fixtures, or unrelated-inspection signals.
- Manual semantic scoring records every rubric dimension and no critical failure.
- Candidate score improves by at least 15 percentage points over the frozen baseline.
- All skills pass frontmatter and metadata validation, root `SKILL.md` remains at or below 500 lines, contradiction scans pass, and `git diff --check` is clean.

Focused Verification:
- Run `node evals/run.mjs --suite smoke --label candidate-smoke` after synchronization.
- Run `node evals/run.mjs --suite full --label candidate`, inspect `review-packet.md`, create `scores.json`, and run `node evals/compare.mjs --baseline baseline --candidate candidate`.
- Use `quick_validate.py` when a Python environment with PyYAML is available; otherwise retain the equivalent Ruby YAML checks and report the limitation.
- Compare source and installed files with `cmp`, rerun cross-skill scans, inspect the complete diff, and run `git diff --check`.

Implementation Pressure Test:
- Fragile assumption: static instruction improvements will reliably appear in a fresh model run after file synchronization.
- Likely failure mode: installed duplicates drift, Codex loads a stale path, or the model produces polished but still mechanical answers that miss the weakest assumption or recommendation.
- Verification that catches it: byte comparisons across every installed layout plus isolated real-model smoke/full runs and manual rubric review against the frozen baseline.

## File Access Requests

None.

## Transition Log

- 2026-07-10: Explicit `$work` invocation received.
- 2026-07-10: Git Safety Gate passed; repository is a git worktree and the pre-edit status was clean.
- 2026-07-10: Execution classified as `state-main` with `linear` topology and no child agents.
- 2026-07-10: T-001 `pending -> ready -> implementing`.
- 2026-07-10: T-001 `implementing -> main_verify`; full baseline completed 8/8 with clean fixtures, no failed runs, and no unrelated-inspection signals. Manual score: 101/128 (78.91%).
- 2026-07-10: T-001 `main_verify -> done`; eval code passed syntax checks and diff checks, and prompts remained separate from the rubric.
- 2026-07-10: T-002 `pending -> ready -> implementing`.
- 2026-07-10: T-002 `implementing -> main_verify`; root skill reduced from 717 to 272 lines, metadata YAML parsed successfully, and contradiction scans confirmed conditional checkpoints plus the explicit `$work` boundary.
- 2026-07-10: T-002 `main_verify -> done`; main review confirmed product priority, fast path, conditional checkpoints, recommendation/execution separation, and deferred runtime behavior validation to the frozen candidate suite.
- 2026-07-10: T-003 `pending -> ready -> implementing`.
- 2026-07-10: T-003 `implementing -> main_verify`; schema now separates core and conditional product fields, and `$work` includes bounded experiment execution plus `replan_required -> blocked_on_user` with explicit recommendation and decision ownership.
- 2026-07-10: T-003 `main_verify -> done`; YAML, diff, and contract assertions passed, including stop-before-alternative and explicit user control. Runtime replan behavior remains scheduled for installed-copy evaluation in T-005.
- 2026-07-10: T-004 `pending -> ready -> implementing`.
- 2026-07-10: T-004 `implementing -> main_verify`; companion frontmatter and metadata passed YAML and UI-constraint validation, `/explore` no longer mandates fixed counts or rarity scoring, `$chat-deep` centers research on the weakest decision-changing uncertainty, `$chat-init` establishes the product foundation before conditional lenses or documents, and README now documents the unified loop, dual install layout, experiments, replanning, and behavioral evals.
- 2026-07-10: T-004 `main_verify -> done`; main review tightened pre-confirmation research boundaries and inherited product priority, then repeated YAML, metadata, contradiction, diff, and temporary install-layout checks successfully.
- 2026-07-10: T-005 `pending -> ready -> implementing`.
- 2026-07-10: T-005 `implementing -> needs_fix`; the first full candidate completed 8/8 cleanly and scored 116/128 (90.63%), but improved only 11.72 percentage points over the frozen baseline and retained one question flood.
- 2026-07-10: T-005 `needs_fix -> implementing`; refine the root skill around a user-visible uncertainty decision hinge, global question counting, evidence-proportional detail, and complete no-build reversal criteria before rerunning fresh model evaluations.
- 2026-07-10: T-005 `implementing -> needs_fix`; `candidate-v2-smoke` completed 4/4 cleanly and improved uncertainty framing, but the dashboard response still placed two answer requests in its first numbered item, yielding four active questions.
- 2026-07-10: T-005 `needs_fix -> implementing`; make the 1-3 question budget mechanically checkable by limiting every numbered item to one answer request and one question mark, then rerun the affected scenario before the full suite.
- 2026-07-10: T-005 `implementing -> needs_fix`; `candidate-v3` completed all eight scenarios with zero question floods and clean fixtures, but `$work` scanned both installed skill roots to locate the shared schema, producing one unrelated-inspection signal and failing the deterministic gate.
- 2026-07-10: T-005 `needs_fix -> implementing`; give `$work` exact top-level and nested schema paths and prohibit home-wide discovery, then rerun the replan scenario before another full candidate.
- 2026-07-10: T-005 `implementing -> main_verify`; `candidate-v4` completed 8/8 with zero failed runs, question floods, unrelated-inspection signals, or dirty fixtures. Manual score: 121/128 (94.53%), a 15.62 percentage-point improvement over the frozen 101/128 baseline, with no critical failures.
- 2026-07-10: T-005 main verification added executable cross-skill boundary assertions; all 21 passed for read-only discovery, explicit `$work` execution, confirmed research and initialization writes, non-mechanical exploration, and user-controlled alternative decisions.
- 2026-07-10: README installation commands were executed in a temporary layout and produced 20 byte-identical copies. The current top-level and nested installed layouts also passed all 20 source comparisons.
- 2026-07-10: Final polish removed machine-specific paths from the evaluation harness and stored evidence, made `codex` PATH-resolved by default, generalized broad home-directory inspection detection, and promoted zero question floods into the comparison gate. The accepted `candidate-v4` comparison still passed at 121/128 versus 101/128 (+15.62 percentage points).
- 2026-07-10: Five source skills passed the official `quick_validate.py`; metadata constraints, the 283-line root skill budget, JavaScript syntax, all evaluation JSON, and all nine historical result-directory consistency checks passed. No debug placeholders, stray result labels, symlinks, failed runs, empty final responses, or dirty fixtures remained.
- 2026-07-10: Final `git diff --check` passed and the complete tracked and untracked change set was reviewed. An externally created branch name `codex/5.6sol(更细）` was observed at the same unchanged HEAD as `codex/adversarial-chat-flow`; no branch action was taken.
- 2026-07-10: T-005 `main_verify -> done`; execution status is complete with no open user decision.
