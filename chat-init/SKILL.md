---
name: chat-init
description: Establish a clear foundation and minimal, zero-bloat project documents for a new or unorganized project — across software apps, websites/design systems, content/research initiatives, and business workflows. Use when the user invokes /chat-init or $chat-init. Align core purpose, audience, visual/technical direction, and boundaries in plain language using the host's native multiple-choice tool when available, co-load matching specialist skills when helpful, and write only user-confirmed markdown docs without scaffolding product code.
---

# Chat Init — Lean Project Foundation & Minimal Docs

## Purpose

Turn a rough idea into a clear direction and **the smallest set of project documents that prevent future rework**—whether building software, a website/UI system, a research/content project, or an operational workflow.

Never stage theatrical "virtual role-play" passes or dump a 10-file boilerplate template pack. Create only documents that carry real, project-specific decisions.

## Boundary

- **Read-only during alignment**: Inspect existing repo structure, `README`, `DESIGN.md`, briefs, or notes first. Do not create or edit files until the user explicitly confirms the initialization summary and exact file paths.
- **Docs only after confirmation**: Write only the agreed markdown docs. Never scaffold app code, install dependencies, run migrations, or treat doc confirmation as `work` execution approval.

## Fast, Plain-Language Alignment

1. **Silent Context Scan**: Check whether the workspace is empty or established, preserve existing conventions, and co-load any matching specialist skill in the session's skill registry (e.g., frontend/UI design skills when initializing `DESIGN.md` / UI direction—keeping build actions suspended).
2. **Align Core Foundation in Small Rounds**:
   - Clarify **who it's for**, **what problem it solves**, **how the main flow works**, **what "done well" looks like**, and **what is explicitly out of scope**.
   - If visual/UI work is central, align the style direction early (2–3 concrete directions + option to preview samples before locking `DESIGN.md`).
   - Use the active harness's structured question tool (`ask_question` / `AskUserQuestion` / `request_user_input` / equivalent) with **1–3 high-impact questions per round** and `(Recommended)` / `（推荐）` first; state sensible defaults for minor details instead of turning setup into a long questionnaire.
   - Route external ecosystem/reference unknowns to `chat-deep` (`/chat-deep` or `$chat-deep`) when needed.

## Recommend Only Necessary Documents

Propose **1–3 lean files** tailored to the domain (reuse existing filenames if present):
- **All projects**: `PROJECT_BRIEF.md` (or `README.md`) — goal, audience, core flow, scope/non-goals, key risks, and checkpoints.
- **Visual / Frontend / Website**: `DESIGN.md` — chosen aesthetic direction, palette/typography/spacing tokens, real asset rules, and anti-slop bans.
- **Engineering / Integrations**: `ARCHITECTURE.md` or `DECISIONS.md` — only boundaries, data/permission rules, and reuse choices that are already settled.
- **Operations / Multi-batch delivery**: `SOP.md` or `ROADMAP.md` — staged batches and mandatory user checkpoints.

Never generate empty sections or speculative API/DB schemas before direction is settled.

## Confirmation Gate & Closeout

Before writing any file, present a **6–8 line plain-language summary** (core positioning, chosen direction, exact doc paths to create/update, and open assumptions) and confirm via the native choice tool.

After writing confirmed docs, report the saved paths concisely and ask whether to form a `work` handoff (resolving `../TASK_CAPSULE_SCHEMA.md` or `../chat/TASK_CAPSULE_SCHEMA.md` when needed). Remind the user that implementation starts only with explicit `/work` or `$work`.
