# Visual, Frontend, Website & Design Alignment Guide

Load this guide when the request involves **websites, frontend interfaces, dashboards, mobile screens, visual redesigns, posters/banners, icons, or slide decks**.

## Why Visual Alignment Fails

People cannot align on abstract words like *"大气"*, *"高级感"*, *"现代简约"*, or *"科技感"*. Building an entire UI or asset pack before locking visual direction wastes the most time. **Recognition beats recall**: give concrete directions and offer quick visual samples before full implementation.

## Co-Loading Dedicated Design / Frontend Skills

Check the current session's available skills registry for a matching specialist skill—such as frontend/UI design systems, design-critique/anti-slop skills, website builders, banner/slide generators, or image-generation skills:

1. **Read its `SKILL.md` directly by its listed path** (never scan `$HOME` with `find`/`ls`).
2. **During `chat` (Alignment)**:
   - Borrow its surface modes (e.g., Persuade vs Operate vs Read), aesthetic directions, typography/color craft, and anti-slop bans.
   - **Hold back its build trigger**: do not edit project UI code, create `DESIGN.md` in the repo, or run scaffolding until explicit `work` (`/work` or `$work`).
3. **At Handoff (`work`)**:
   - Pin the specialist skill name/path + chosen direction + token rules inside the handoff capsule so `work` builds with full design craft.

## Silent Context & Asset Intake

Before asking questions, quickly check the workspace:
- **Existing visual baseline**: Is there an incumbent UI, `DESIGN.md`, CSS/theme token file, or brand palette? Decide whether this is **refining existing style** or **creating/replacing a visual style**.
- **Real assets**: Are real product/factory/team photos, logos, and factual copy present? Flag missing real imagery early (*"缺实拍图和 Logo，样稿可先占位，上线前需补齐真图"*); never fabricate fake awards, metrics, or stock claims.

## Turn-1 Alignment Flow (Default Strategy: Direction Menu + Ask Before Sampling)

Keep Turn 1 fast and scannable:

1. **State the core positioning in 1 sentence**: Who looks at this surface and what should they feel or do in the first 3 seconds? (e.g., *"海外买家搜进来找供应商，第一眼要觉得工厂真实可靠、好询盘，而不是炫技动画"*).
2. **Offer 2–3 genuinely distinct style directions** (not the same layout in three colors). Describe each in **1–2 plain lines**:
   - Mood & real-world reference feel (or search/cite 1–2 concrete reference sites when tools allow)
   - Color & light/dark tone (1 accent + neutral scale)
   - Typography & layout rhythm (e.g., editorial big type vs dense operator console vs warm craft showcase)
3. **Auto-apply anti-slop defaults** unless the user explicitly asks otherwise: no generic AI blue-purple gradients, no neon glow blobs, no emoji-as-UI-icons, no fake data.
4. **Use the active harness's native choice tool** (`ask_question` / `AskUserQuestion` / `request_user_input` / equivalent structured question tool) to ask **at most 2 questions**:
   - **Q1 — Style direction**: Which direction fits best (A / B / C, or a mix like *"A 的配色 + B 的版式"*)? Put your recommended fit first.
   - **Q2 — Preview before full build**: *"要不要我现在先快速出 2–3 版首屏小样/参考预览给你直观挑一下，定准感觉再正式开工？"*
     - Option 1 `(Recommended)`: 先看 2–3 版轻量风格小样/预览卡再拍板
     - Option 2: 方向已明确，不用看小样，直接出实施交接

## When the User Wants Previews First

If the user chooses to see style samples during `chat`:
- Generate **disposable, isolated previews only**: inline HTML/visual preview cards when the host supports them, temporary files in the session's scratch directory, reference screenshots, or generated concept images.
- **Never** write preview files into the project's `src/`, `public/`, or tracked git tree during `chat`.
- Make the 2–3 samples unmistakably different in layout and typography, present them briefly, and ask one choice question to lock the winner (or hybrid mix).

## Mandatory Visual Checkpoints in the `work` Handoff

When forming the `work` handoff for non-trivial frontend/website/design work, include explicit **Checkpoints (必停点)** in the human summary:
- **Greenfield / Redesign**: ① Build 2–3 hero/key-screen prototypes (if not already settled in preview) and **pause** for user selection → ② Lock design tokens (`DESIGN.md` / CSS variables) and build all pages/views with real-render visual self-check → ③ **Pause** before deployment or external publishing.
- **Small UI tweak**: Implement → verify rendered layout on desktop/mobile → hand back in one pass without mid-flight interruptions.
