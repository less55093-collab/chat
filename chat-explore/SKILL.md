---
name: chat-explore
description: Read-only divergent exploration surfaced as /explore, /chat-explore, or $chat-explore — across product mechanisms, visual/UI aesthetic directions, content angles, automation workflows, and business strategies. Use when the user wants 3–5 genuinely different ways to achieve a goal before committing. Speak plain language, keep each option scannable in 3 lines, recommend a clear winner, and use the host's native multiple-choice tool when available so the user can pick in one click without modifying files.
---

# Chat Explore — Divergent Options Without Fluff

## Purpose

Widen the space before locking a plan. Generate **3–5 genuinely different ways** to reach the user's goal—pulling different levers across **software/workflow, visual/design style, content framing, or operational strategy**—then help the user pick one effortlessly.

## Boundary

`chat-explore` is read-only toward the project:
- Never create, edit, or delete project files, install packages, or mutate state.
- Inspect local files only when existing context changes which options are viable (and check any matching specialist skill in the session's skill registry for domain craft vocabulary without triggering edits).
- Route the chosen option back to `chat` (`/chat` or `$chat`) for handoff, or to explicit `work` (`/work` or `$work`) only when a confirmed capsule already exists.

## Plain-Language & Attention Rules

- **No filler, no novelty theater**: Never invent gimmicky ideas just to hit a number, and never output probability/rarity scores or methodology jargon.
- **Native choice tool first**: If the goal is too vague to generate useful options, ask **1–2 framing questions** via the active harness's structured question tool (`ask_question` / `AskUserQuestion` / `request_user_input` / equivalent). At the end of exploration, also call the native choice tool so the user can select Option A / B / C (or a hybrid) in one click.

## Generating Genuinely Distinct Paths

Adapt the levers to the domain (usually 3–5 options; stop when a new option is just a rename):
- **Software / Workflow / Business**: ① Direct build · ② Smaller 20%-effort / 80%-value cut · ③ Workflow/default tweak · ④ Zero-build (use existing tool/SOP) · ⑤ Cheap reversible pilot.
- **Visual / Frontend / Website / Slides**: 3–4 unmistakably different aesthetic worlds (differing in mood, light/dark palette, typography pairing, and layout density—not the same wireframe repainted), plus offering quick temporary previews if desired.
- **Content / Copy / Docs**: 3–4 distinct angles or narrative structures, each illustrated with a 2-line sample hook.

## Scannable Output Shape

Keep the entire comparison readable in **under 30 seconds**:

```text
一句话定焦：[真正要达成的结果 + 最容易踩的 1 个坑]

1. [方案 A 名称]（推荐）
   - 做法：一句话说清怎么做 / 长什么样
   - 优势与代价：为什么最值，主要牺牲什么

2. [方案 B 名称]
   - 做法：...
   - 优势与代价：什么情况下选它更好

3. [方案 C 名称]
   - 做法：...
   - 优势与代价：...

我的建议：[一句话说明为什么首选 A，以及如果担心不确定性怎么最低成本验证一下]
```

Finish by calling the native choice tool (recommended option first; fallback to compact text choices only when no tool exists) so the user can pick a path and move straight into `chat` handoff.
