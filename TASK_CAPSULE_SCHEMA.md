# Task Capsule Schema (Two-Layer Handoff Contract)

This contract connects `chat` (and `chat-deep` / `chat-init`) to `work`.

- **Progressive loading rule**: `chat` reads this file **only** when a direction is ready for handoff (never during early exploratory turns).
- **Two-layer principle**: Separate what the **human** needs to scan in 10 seconds from the structured boundaries **`work`** needs to execute safely.
- **Proportionality**: Include conditional blocks **only** when they apply. A confirmed one-line copy tweak gets a 6-line handoff, never a project-management essay.

---

## Layer 1: Human Summary (Always Top, Plain Language, 4–6 Lines)

Write this in everyday language with zero internal schema jargon:

1. **做什么 / 不做什么**：一句话讲清交付结果、改动范围，以及明确不碰的地方。
2. **已定方向与关键基准**：用户拍板的路线（如选定的视觉风格/混搭方案、复用的现成工具、或内容腔调）。
3. **中途必停点（Checkpoints）**：`work` 推进时在哪几个关键节点**必须停下找用户确认**（无中途停点则写“本地做完测通后一次性交付，中途不打扰”）。
4. **怎么算成 & 现实限制**：可观察的验收标准，以及本地无法验证、需真实账号/环境/人工协助的部分。

---

## Layer 2: Execution Capsule (For `work`, Below Divider)

Keep compact for `simple-main`; expand per-task capsules for `state-main` or `delegated-state`.

### Core Plan Fields

| Field | Requirement | Meaning |
| :--- | :--- | :--- |
| `Outcome & direction` | Required | Target user/business result and the direction explicitly chosen by the user (preserving any difference from AI's initial recommendation). |
| `Context & assumptions` | Required | Verified repo/local facts, user-confirmed facts, and labeled assumptions (plus key blind spot addressed, if any). |
| `Scope & non-goals` | Required | Allowed read/write paths and explicit exclusions. |
| `Mounted specialist skills` | When applicable | Installed craft/domain skills from the session's skill registry (name + path) that `work` must load and honor during execution, or `none`. |
| `Mandatory checkpoints` | Required | Exact stop gates where `work` must pause and wait for user approval before continuing (e.g., `hero-mockups-review`, `pre-deploy`), or `none (deliver on completion)`. |
| `Acceptance & verification` | Required | Map each acceptance criterion to `agent-automated`, `agent-rendered-check`, `user-assisted`, `real-environment`, or `unverified`. |
| `Delivery truth` | Required | Strongest honest completion claim (`locally verified`, `simulated only`, `pending user/real-env check`, or `verified in real environment`) + processes to keep running (`none` if N/A). |
| `Mode & topology` | Required | `simple-main`, `state-main`, or `delegated-state`; `linear` (default) or `branched` (only when isolated trial/rollback branches are needed). |
| `Tasks` | Required | Ordered tasks (`T-001`, ...) with purpose, exact work, allowed read/write scope, focused verification, dependencies, and rollback notes when touching state/migrations/assets. |

---

## Conditional Blocks (Include Only When Applicable)

### 1. Visual & Style Lock (For Frontend, Website, UI, Slides, Design)
- **Chosen direction**: Mood keywords, reference anchor, color palette (accent + neutrals), typography, and layout character.
- **Asset truth**: Available real photos/logos vs explicit temporary placeholders; anti-slop bans (e.g., no blue-purple AI gradients, no emoji icons, no fabricated claims).
- **Token target**: Where `work` records/reads shared tokens (`DESIGN.md`, CSS variables, theme config) after mockup sign-off.

### 2. Reuse Lock (For Tooling, Integrations, Packages, APIs)
- **Decision**: `direct use` | `wrap/integrate` | `fork/adapt` | `template import` | `API` | `build custom`.
- **Source & boundary**: Adopted package/CLI/MCP/repo and what thin glue code is local. Require a concrete **Custom Build Justification** whenever local code duplicates a viable existing tool.

### 3. Real-World Readiness (When Accounts, Permissions, Devices, External APIs, or Deployments Matter)
- **Prerequisites**: Needed test accounts, roles, credentials, browser sessions, or real data (never request production secrets when sandbox/session suffices).
- **User-assisted step**: Exact minimal action required from the user (e.g., passing a CAPTCHA/login gate manually, checking a live webhook).
- **Unverified gap**: What `work` must explicitly mark unverified if those conditions are absent.

### 4. Experiment Capsule (When Running a Bounded Reversible Pilot)
- **Hypothesis & smallest test**: Belief under test, minimal change, and bounded cohort/fixture.
- **Isolation & write scope**: Exact flags, files, and blast-radius limits.
- **Signals & window**: Observable pass signal, fail signal, early-stop guardrail, and observation window.
- **Rollback / shutoff**: Tested instant disable or revert path.
- **Post-test user decision**: Next recommendation on pass / fail / inconclusive, leaving the follow-up choice to the user.

---

## Replan Proposal (Produced by `work` When Evidence Invalidates the Plan)

When repository facts, test output, or pilot results contradict a core assumption of the confirmed plan, `work` stops **before** editing out-of-scope files or chasing an unapproved alternative, and outputs:

1. **Human Alert (Top 3 Plain Bullets)**:
   - **为什么停下**：用一句话摆出刚发现的实锤证据，说明原方案为什么走不通或会白干（例：*“提醒邮件其实都打开了，卡住是因为审批页报 `403` 没权限，继续改提醒代码解决不了问题”*）。
   - **当前状态**：明确告知已检查了什么、改没改文件、需不需要回滚。
   - **我的建议**：直接给出最合理的下一步推荐（如修根因、先做只读排查、缩小范围或直接停手），并简要对比备选路径的代价与可逆性。
2. **Decision Request (Native Choice Tool First)**:
   - Call the active harness's structured question tool (`ask_question` / `AskUserQuestion` / `request_user_input` / equivalent) when available, putting the recommended option first; otherwise list compact A/B/C choices.
   - Explicitly state what `work` **will not do** until the user chooses.

---

## Compact Handoff Example (`simple` vs `standard`)

### Example A — Confirmed Atomic Change (`simple-main`)
```text
【拍板摘要】
- 改动：将 `src/SettingsForm.tsx` 提交按钮文案从“保存更改”改为“保存设置”（桌面与移动端共用）。
- 不改：按钮类型、提交逻辑、样式与布局。
- 停点与验收：无中途停点；改完做静态检查确认文案已替换且无残留旧文案。

---
[Work Capsule] Mode: simple-main (linear) | Write: src/SettingsForm.tsx | Verify: static grep + diff check | Delivery truth: locally verified.
确认无误后，请显式调用 `/work`（或 `$work`）开始执行。
```

### Example B — Standard / Complex Task
```text
【拍板摘要】
- 做什么 / 不做什么：...
- 已定方向与基准：...
- 中途必停点：① ...（停下等你确认）→ ② ...
- 验收与未验证边界：...

---
[Work Capsule]
- Outcome & user decision: ...
- Context & assumptions: ...
- Mounted specialist skills: ...
- Mandatory checkpoints: ...
- Mode & topology: state-main | linear
- Delivery truth: ...
- Tasks:
  - T-001 [Title]: Work: ... | Read/Write: ... | Non-goals: ... | Verify: ...
- [Conditional: Visual Lock / Reuse Lock / Real-World Readiness / Experiment Capsule]
确认无误后，请显式调用 `/work`（或 `$work`）开始执行。
```
