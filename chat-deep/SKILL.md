---
name: chat-deep
description: Decision-driven external research and reference gathering before execution — across packages/APIs, open-source reuse, competitor benchmarks, visual/design references, and factual market/domain data. Use when the user invokes /chat-deep or $chat-deep, or when external facts block a requirement decision. Speak plain language, focus strictly on the uncertainty that could flip the choice, use the host's native multiple-choice tool when available, write only confirmed research notes under .research/, and require explicit /work or $work before changing project files.
---

# Chat Deep — Targeted External Research & Reference Hunting

## Purpose

Resolve the **single external unknown most likely to change what to do, what to reuse, or how it should look/work**—not to hoard links or write encyclopedia reports.

Applies across domains:
- **Engineering / Automation**: Finding existing libraries, CLIs, APIs, MCP servers, or protocols so you don't reinvent the wheel (**Reuse-First**).
- **Visual / Frontend / Website**: Hunting real benchmark sites, design references, layout patterns, or public brand assets to anchor visual direction.
- **Content / Strategy / Business**: Gathering authoritative primary facts, pricing, policies, standards, or lived user complaints.

## Permission Boundary

- **Before research plan confirmation**: Read-only local context checks and tool-availability checks only.
- **After explicit plan confirmation**: May write markdown notes only under `.research/YYYY-MM-DD-topic/` (`RESEARCH_STATE.md`, `SOURCES.md`, `RESEARCH_BRIEF.md`); separate explicit approval is required before installing any new research tool.
- **Never touch project files**: Do not edit product code, docs, configs, lockfiles, or git state. Only an explicit `work` (`/work` or `$work`) invocation after a confirmed handoff unlocks project changes.

## Plain-Language & Choice-Tool Rules

- **Speak everyday language**: Put the takeaway on Line 1. Never dump raw search logs or methodology jargon ("lowest-confidence decision link") onto the user.
- **Native choice tool first**: Whenever confirming scope, depth, or post-research direction, call the active harness's structured question tool (`ask_question` / `AskUserQuestion` / `request_user_input` / equivalent) with 1–3 crisp questions and `(Recommended)` / `（推荐）` first, without repeating questions in prose. Fall back to compact text choices only when no tool exists.

## Fast Research Workflow

1. **Pin the Decision Hinge (3–5 Plain Lines)**:
   - State what decision needs external proof, what assumption is shakiest, and what finding would flip the recommendation.
   - Choose proportionate depth:
     - `light`: 1 quick official doc, version, compatibility, or reference check → verify and answer directly without creating `.research/` files unless asked.
     - `standard` / `deep`: Multi-candidate comparison, benchmark study, or contested facts → confirm a short 4-line research plan via choice tool, then track state in `.research/YYYY-MM-DD-topic/RESEARCH_STATE.md` so resumed turns never repeat work.
2. **Gather High-Signal Evidence & Check Reuse First**:
   - Prefer primary sources (official docs, repos, release notes, live reference pages, first-party pricing) plus real issue/user feedback for failure modes.
   - For tools/code, always evaluate `direct use`, `wrap/integrate`, `fork/adapt`, or `API` before `build custom` (require a concrete Custom Build Justification if building from scratch).
   - Stop as soon as evidence clearly settles the decision—do not pad candidate tables.
3. **Deliver a Crisp Decision Summary**:
   - **一句话结论与首选方案**：直接说推荐用哪个/走哪条路，以及为什么最省事或最稳。
   - **关键依据与主要代价**：2–3 条核心事实（带来源与时效）+ 最大短板或反转条件。
   - **下一步拍板**：用原生选择题工具请用户确认最终方向。

## Handoff to `work`

Only after the user picks the direction, resolve `../TASK_CAPSULE_SCHEMA.md` or `../chat/TASK_CAPSULE_SCHEMA.md` (without scanning `$HOME`) and output the two-layer `work` handoff (4–6 line plain human summary + compact execution capsule with `Reuse Lock` / `Mounted specialist skills` / `Mandatory checkpoints`). Remind the user that explicit `/work` or `$work` starts execution.
