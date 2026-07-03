#!/usr/bin/env python3
"""Structural validator for $work completion summaries.

Usage:
    python3 check_completion.py <summary-file.md>
    cat summary.md | python3 check_completion.py -

Checks the completion summary's structural contract from work/SKILL.md:

1. A Verification Ledger section ("验证台账" or "Verification Ledger") exists.
2. The ledger is a markdown table with at least one data row.
3. Every ledger row has a non-empty command cell, a non-empty raw-output
   excerpt cell, and a recognized verdict
   (pass / fail / pending-user / not-verified).
4. No row uses narrative filler ("should work", "looks correct", "应该没问题",
   "看起来正确") in place of output.
5. Any fail row, or missing evidence, fails the check.
6. An Independent Review verdict is stated ("独立审查" or "Independent Review").
7. A Delivery truth statement is present ("交付真实性声明" or
   "Delivery truth statement").
8. A Landing Checklist is present ("落地清单" or "Landing Checklist") and
   contains a conclusion line ("结论" or "Conclusion").
9. If any ledger row is pending-user / not-verified, the summary must not
   contain an unconditional ready-to-use claim on the conclusion line.

Exit code 0 when all checks pass, 1 when any check fails, 2 on usage error.
Output is a short human-readable report; each failure names the missing piece.
"""

import re
import sys

VERDICT_PATTERN = re.compile(
    r"\b(pass|fail|pending-user|not-verified)\b|通过|失败|待用户|未验证",
    re.IGNORECASE,
)
FAIL_PATTERN = re.compile(r"\bfail\b|失败", re.IGNORECASE)
UNVERIFIED_PATTERN = re.compile(
    r"\b(pending-user|not-verified)\b|待用户|未验证", re.IGNORECASE
)
NARRATIVE_FILLER = re.compile(
    r"should\s+work|looks?\s+correct|应该没问题|应该可以|看起来正确|看起来没问题",
    re.IGNORECASE,
)
LEDGER_HEADINGS = ("验证台账", "verification ledger")
REVIEW_HEADINGS = ("独立审查", "independent review")
TRUTH_HEADINGS = ("交付真实性声明", "delivery truth statement")
LANDING_HEADINGS = ("落地清单", "landing checklist")
CONCLUSION_MARKERS = ("结论", "conclusion")
READY_CLAIM = re.compile(r"即可直接使用|ready\s+(for|to)\s+use|直接可用", re.IGNORECASE)


def find_section(lines, headings):
    """Return the line index where any of the headings appears, else -1."""
    for i, line in enumerate(lines):
        lowered = line.lower()
        if any(h in lowered for h in headings):
            return i
    return -1


def parse_ledger_rows(lines, start):
    """Collect markdown table data rows after the ledger heading."""
    rows = []
    in_table = False
    for line in lines[start + 1:]:
        stripped = line.strip()
        if stripped.startswith("|"):
            cells = [c.strip() for c in stripped.strip("|").split("|")]
            # skip header and separator rows
            if all(re.fullmatch(r":?-{2,}:?", c) for c in cells if c):
                in_table = True
                continue
            if not in_table:
                # header row (before separator)
                continue
            rows.append(cells)
        elif in_table and stripped == "":
            break
        elif in_table:
            break
    return rows


def check(text):
    lines = text.splitlines()
    problems = []
    warnings = []
    has_unverified = False

    # 1-5: Verification Ledger
    ledger_at = find_section(lines, LEDGER_HEADINGS)
    if ledger_at < 0:
        problems.append("缺少验证台账（验证台账 / Verification Ledger 段落未找到）")
    else:
        rows = parse_ledger_rows(lines, ledger_at)
        if not rows:
            problems.append("验证台账存在但没有任何数据行（需要 markdown 表格，每条验收标准一行）")
        for n, cells in enumerate(rows, 1):
            row_text = " | ".join(cells)
            if len(cells) < 5:
                problems.append(f"台账第 {n} 行列数不足（需要：# / 验收标准 / 命令 / 输出摘录 / 结论）")
                continue
            _, criterion, command, output, verdict = cells[:5]
            if not criterion:
                problems.append(f"台账第 {n} 行缺少验收标准")
            if not command or command in ("-", "无", "N/A", "n/a"):
                problems.append(f"台账第 {n} 行缺少实际执行的命令/动作")
            if not output or output in ("-", "无", "N/A", "n/a"):
                problems.append(f"台账第 {n} 行缺少原始输出摘录 —— 没有输出摘录的条目视为未验证")
            if NARRATIVE_FILLER.search(row_text):
                problems.append(f"台账第 {n} 行使用了叙述性断言（如 should work / 应该没问题）代替真实输出")
            if not VERDICT_PATTERN.search(verdict):
                problems.append(f"台账第 {n} 行结论无法识别（需要 pass / fail / pending-user / not-verified）")
            elif FAIL_PATTERN.search(verdict):
                problems.append(f"台账第 {n} 行结论为 fail —— 存在失败项时工作不算完成")
            elif UNVERIFIED_PATTERN.search(verdict):
                has_unverified = True

    # 6: Independent Review verdict
    if find_section(lines, REVIEW_HEADINGS) < 0:
        problems.append("缺少独立审查结论（独立审查 / Independent Review 未找到）")

    # 7: Delivery truth statement
    if find_section(lines, TRUTH_HEADINGS) < 0:
        problems.append("缺少交付真实性声明（交付真实性声明 / Delivery truth statement 未找到）")

    # 8: Landing Checklist + conclusion
    landing_at = find_section(lines, LANDING_HEADINGS)
    if landing_at < 0:
        problems.append("缺少落地清单（落地清单 / Landing Checklist 未找到）")
    else:
        tail = lines[landing_at:]
        conclusion_at = find_section(tail, CONCLUSION_MARKERS)
        if conclusion_at < 0:
            problems.append("落地清单缺少结论行（结论 / Conclusion）")
        elif has_unverified:
            # 9: unverified rows must not coexist with an unconditional ready claim
            conclusion_text = " ".join(tail[conclusion_at:conclusion_at + 3])
            if READY_CLAIM.search(conclusion_text):
                problems.append(
                    "台账存在 pending-user / not-verified 项，但落地清单结论声称可直接使用 —— 交付声明与证据不符"
                )

    return problems, warnings


def main():
    if len(sys.argv) != 2:
        print(__doc__)
        return 2
    path = sys.argv[1]
    if path == "-":
        text = sys.stdin.read()
    else:
        try:
            with open(path, encoding="utf-8") as f:
                text = f.read()
        except OSError as e:
            print(f"无法读取文件: {e}")
            return 2

    problems, warnings = check(text)
    for w in warnings:
        print(f"[warn] {w}")
    if problems:
        print(f"完成总结结构检查未通过，共 {len(problems)} 个问题：")
        for p in problems:
            print(f"  ✗ {p}")
        return 1
    print("完成总结结构检查通过：验证台账、独立审查、交付真实性声明、落地清单均完整。")
    return 0


if __name__ == "__main__":
    sys.exit(main())
