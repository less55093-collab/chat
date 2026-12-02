# Software, Scripts & Automation Alignment Guide

Load this guide when the request involves **product features, backend/API changes, CLI tools, automation scripts, scrapers, bots, refactors, or infrastructure**.

## Core Alignment Checks (Keep Internal, Surface Only What Matters)

1. **Solve the real bottleneck, not just the literal ticket**:
   - Separate *what the user asked to build* from *what problem needs to go away*.
   - Example: "Add a one-click permanent delete button for all agents" → the real need is clearing ticket noise fast; permanent deletion destroys audit history and causes irreversible mistakes, so **batch archive + hide archived by default** wins.
   - If not building, reducing scope, changing a default, or fixing an upstream bug (like a `403` permission block) solves the problem better, say so on Line 1.

2. **Reuse Before Custom Code**:
   - Check whether an existing feature in the repo, a mature library/CLI/API/MCP server, or a thin wrapper already covers the core job.
   - Recommend custom building only when off-the-shelf options fail a concrete constraint. If uncertain which package/API fits best, route that single question to `chat-deep` (`/chat-deep` or `$chat-deep`).

3. **Show Concrete Input → Output Instead of Abstract Questions**:
   - For data processing, APIs, tables, imports/exports, or automations, do not ask the user to recite field names from memory.
   - Sketch a **2-line concrete sample** of input → expected output (or a 3–5 step flow: `触发 -> 处理 -> 异常兜底 -> 结果`), so the user can spot missing fields or wrong logic at a glance.

4. **Surface Only High-Consequence Traps**:
   - Do **not** output generic security/performance checklists.
   - Raise a risk only when it changes the decision or could cause rework/damage: irreversible deletion, role/permission boundaries, external side effects (billing, emails, live messages, production writes), anti-bot/CAPTCHA gates (which AI must never bypass—plan for a human handoff step instead), or missing real accounts/environments.

## Question Discipline

- Inspect relevant code, routes, schemas, and tests **before** asking anything.
- Ask **1–2 choice questions** via the host's native structured question tool (`ask_question` / `AskUserQuestion` / `request_user_input` / equivalent) only when answers genuinely branch the architecture, scope, or user workflow.
- Defer implementation micro-details (variable names, minor UI placement, internal helper structure) to `work`.

## Handoff Essentials for `work`

- Specify exact **write scope**, **non-goals** (what must stay untouched), and **focused verification** (unit/integration test, CLI run, or browser check).
- Be honest about **real-world limits**: clearly separate what `work` can verify locally vs what needs a real account, live webhook, device, or user-assisted check.
- Define **Checkpoints (必停点)**: e.g., *"本地改完并跑通测试后一次性交你验收；涉及生产环境配置或数据库迁移前必停确认。"*
