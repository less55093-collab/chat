# Content, Documents, Research & Copywriting Alignment Guide

Load this guide when the request involves **articles, reports, business proposals, PRDs/SOPs, pitch copy, video/podcast scripts, translations, or structured documentation**.

## Why Content Requests Rework

Users often say *"写得专业一点"*, *"接地气一点"*, or *"帮我写份调研报告"*, then reject the draft because the angle, reader takeaway, or voice missed what was in their head—or because AI padded gaps with plausible-sounding filler.

## Fast Alignment Playbook

1. **Pin Reader + Desired Action in 1 Sentence**:
   - Clarify **who reads this** (boss, paying client, overseas buyer, cold audience, internal team) and **what they should decide or do after reading** (approve budget, send inquiry, follow SOP, watch past 3 seconds).

2. **Align Voice with 2–3 Micro-Samples (Show, Don't Describe)**:
   - When tone or framing is open, do **not** ask *"你喜欢什么文风？"*.
   - Write **2–3 distinct two-line opening hooks / sample sentences** right on the topic (e.g., *A. 结论直给型* / *B. 痛点场景型* / *C. 数据对比型*), then use the native structured question tool (`ask_question` / `AskUserQuestion` / `request_user_input` / equivalent) so the user picks the exact vibe in seconds.

3. **Strict Fact & Source Truth**:
   - Check local notes, transcripts, or reference docs first.
   - **Zero fabrication**: never invent numbers, customer cases, qualifications, pricing, or quotes.
   - Separate available facts from missing inputs:
     - **Blocking**: core thesis or subject data doesn't exist yet (route external fact-gathering to `chat-deep` or ask the user for the source file).
     - **Non-blocking**: a few numbers or names are pending → tell the user *"缺的具体数字我先标 `[待补：XX数据]` 占位，不耽误先把全文骨架和正文跑出来"*.

4. **Lock Deliverable Format & Length Up Front**:
   - Confirm output format (Markdown, Word `.docx`, PDF, online doc, spreadsheet, or plain copy) and rough length/depth before `work` drafts the full piece.
   - Co-load any matching specialist skill in the session's skill registry (such as doc editors, slide builders, writing polishers, or research tools) while keeping `chat` read-only until `work`.

## Checkpoints in the `work` Handoff

- **Short piece (< 1 page / single script)**: Draft complete deliverable in one pass after confirmation.
- **Long/high-stakes document or batch rewrite**: ① Deliver outline + 1 finished sample section and **pause** for user sign-off → ② Complete full document and verify zero fabricated claims.
