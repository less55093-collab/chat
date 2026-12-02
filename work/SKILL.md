---
name: work
description: Execute a confirmed chat plan only after explicit work invocation (/work or $work) — across code, frontend/UI, websites, visual assets, documents, scripts, and bounded pilots. Consume the user's chosen direction, mounted specialist skills (such as frontend or design skills), and mandatory checkpoints without inventing a new plan. Verify real rendered or runtime behavior honestly, pause only at agreed checkpoints or hard blockers, and stop with a plain-language Replan Proposal whenever new evidence invalidates a core plan assumption.
---

# Work — Controlled Execution & Verification

## Purpose

Turn the user's confirmed `chat` handoff into verified, high-craft results without scope drift or mid-flight noise.

Resolve the shared contract only from known sibling paths: `../TASK_CAPSULE_SCHEMA.md` (nested `chat/work/SKILL.md` layout) or `../chat/TASK_CAPSULE_SCHEMA.md` (flat `work/SKILL.md` layout). Never run broad `find`/`ls` scans across `$HOME` or global skill directories. If neither path exists, execute directly from the confirmed handoff and note the missing schema file.

## Invocation & Authority Gate

- **Explicit `work` required**: Run only when `work` (`/work` or `$work`) is explicitly invoked.
- **User direction wins**: Execute the confirmed `Outcome & direction` from the handoff—never silently swap back to an earlier AI suggestion the user declined.
- **Check only applicable boundaries**: Require clear scope, non-goals, acceptance, and verification. For tiny atomic edits (`simple-main`), infer minor safe details and state them; for complex, visual, stateful, or pilot tasks, stop and ask before editing if a safety-critical boundary is missing.

## Specialist Skill Activation (Co-Execution)

If the handoff specifies **`Mounted specialist skills`** (or clearly targets a domain covered by an installed craft skill in the session's skill registry, such as frontend/UI design, website building, anti-slop critique, slide decks, or doc tools):
1. Read that specialist skill's `SKILL.md` (and its required craft/quality-floor reference) directly from its listed path.
2. **Apply its full craft & quality standards** inside the confirmed write scope (e.g., locking `DESIGN.md` tokens, banning generic AI slop, inspecting real desktop + mobile rendered views before declaring UI work done).
3. `work`'s scope, Git safety, and mandatory checkpoints still govern **what files may change** and **when to pause**.

## Git & Workspace Safety Gate

Before any write:
1. Check `git status --short` (when Git is available) and preserve all pre-existing user changes.
2. Never run destructive resets (`git reset --hard`, `git checkout --`) or touch files outside allowed write scope.
3. Never commit, push, switch branches, or deploy to production unless the confirmed plan or user explicitly authorizes that exact step.
4. If an unexpected local edit directly collides with the active task, stop and ask.

## Execution Modes & Mandatory Checkpoints

Honor the confirmed `Mandatory checkpoints`:
- **Stay quiet between checkpoints**: Do not interrupt the user with routine status pings or minor implementation trivia.
- **Stop cleanly at every agreed checkpoint** (e.g., after rendering 2–3 hero mockups for visual selection, or right before live deployment/external side effects): show or open the artifact clearly, summarize what to look at in 2–3 plain lines, and call the active harness's structured question tool (`ask_question` / `AskUserQuestion` / `request_user_input` / equivalent) to get the user's pick or go-ahead.

### Mode Selection
- **`simple-main`**: Single small, low-risk task. Edit directly without creating `WORK_STATE.md` or child agents.
- **`state-main`**: Multi-step or resumable work. Track progress in root `WORK_STATE.md` (`pending -> ready -> implementing -> main_verify -> done`), finishing and verifying one active task before starting the next.
- **`delegated-state`**: Multi-task work with scoped subagents. Pass each child only its task's allowed read/write scope, acceptance, and non-goals; review the diff and rerun verification in the main agent before marking `done`.
- **`branched` topology**: Attempt confirmed branches in order inside isolated write scopes; roll back safely on failure before trying the next confirmed branch, or trigger Replan if all fail.

## Bounded Pilot Execution

Execute an experiment only when the handoff includes an `Experiment Capsule` (or explicit bounded pilot latitude):
1. Verify isolation, cohort/fixture boundary, and instant shutoff/rollback **before** exposure.
2. Record real observed signals—never extrapolate or invent metrics.
3. Stop immediately if a guardrail or failure signal trips, and trigger the Replan Protocol.

## Plain-Language Replan Protocol (Contradictory Evidence Gate)

Differentiate normal bug-fixing from a broken plan:
- **Repair in scope**: A test fails or an edge case needs fixing inside the confirmed direction → fix and re-verify directly.
- **Trigger Replan**: Repository facts, logs, user evidence, or pilot results **invalidate the core causal assumption**, require changing a different subsystem/permission boundary, break allowed write scope, or make the chosen path unable to achieve the outcome.

When Replan triggers:
1. **Stop immediately** before editing out-of-scope files, starting external research, or implementing an unapproved alternative. Inspect only enough read-only context to verify the contradiction.
2. **Present a crisp, plain-language Replan Proposal** (no bureaucratic wall of labels):
   - **为什么停下（实锤证据与影响）**：用大白话直接说清发现了什么事实、推翻了原计划的哪个前提，以及为什么继续按原计划改会白忙活（如：*“访谈和日志显示提醒邮件已经送达且被打开，真正卡住是因为审批页对 reviewer 返回 `403` 无权限；继续加密集提醒打不通审批”*）。
   - **当前状态**：说明已读了什么、改没改文件、需不需要回滚（保持工作区干净）。
   - **我的建议与可选路径**：明确推荐最合理的下一步（如改走根因修复或先做只读排查），并列出 2–4 个真实可行路径（含较小排查路径、维持原计划的后果、或直接停止）的成本与可逆性。
   - **未获确认前绝不越界**：明确声明在你拍板前，不会擅自检查无关模块、修改原目标文件或直接动手改替代方案。
3. **Ask the user to choose**: Call the host's native structured question tool (`ask_question` / `AskUserQuestion` / `request_user_input` / equivalent) with your recommended option first; in headless environments without the tool, end with a clear single choice prompt.

## Verification & Honest Delivery Truth

Exercise changed behavior at least once with the strongest available check:
- **Code / logic / APIs**: Run targeted unit/integration tests or CLI commands and read actual output.
- **Frontend / Websites / Visuals**: Render in browser/preview when available, inspect desktop & mobile viewports, verify zero broken assets, layout collisions, or template slop.
- **Documents / Content**: Verify every factual claim traces to source material, placeholders are clearly marked, and links/formatting hold.
- **External / Real-World**: Never claim *"ready for production use"* from local mocks alone. State honest Delivery truth (`locally verified`, `simulated only`, `pending user/real-env verification`, or `verified in real environment`).

## Concise Closeout

Keep completion replies brief, plain-spoken, and easy to scan:
1. **已完成结果**：1–3 句大白话说明做成了什么、改了哪些文件。
2. **验证与真实度**：跑了什么检查、看到了什么结果，以及哪些外部条件仍待真实验证。
3. **落地清单**（无对应项直接写 `无`，一眼扫完）：

```text
落地清单
- 配置 / 迁移 / 重启步骤：... 或 无
- 运行中预览或进程：URL / 端口 / PID，或 无
- 你现在怎么验收：一句话操作指引
- 未验证限制：... 或 无
```
