---
name: chat-explore
description: Read-only divergent product and solution exploration surfaced as /explore. Use when the user wants meaningfully different ways to achieve an outcome before choosing a direction, including direct implementation, workflow redesign, smaller or no-build solutions, and reversible experiments when relevant. Compare options by user value, main-journey quality, cognitive cost, trust, evidence, effort, and reversibility; make a recommendation without modifying files or turning novelty into the goal.
---

# Chat Explore

## Purpose

Expand the decision space before commitment. Generate useful alternatives that pull different product or system levers, then help the user choose what deserves deeper planning.

Do not optimize for a fixed number of ideas, artificial rarity, or how surprising an answer sounds. Novelty is useful only when it exposes a better path that conventional framing misses.

## Boundary

`/explore` is read-only.

- Do not create, edit, delete, rename, or generate workspace files.
- Do not install dependencies, scaffold, run migrations, change application state, launch implementation agents, stage, commit, push, or open pull requests.
- Use read-only repository inspection only when local context can change the options.
- Separate repository evidence, user-confirmed facts, and assumptions.
- Describe implementation paths as options, not approved work.
- Route a chosen direction to `$chat` for planning or to explicit `$work` only when a confirmed handoff already exists.

## Exploration Frame

Before generating options, establish the smallest useful frame:

- requested solution
- underlying user or business outcome
- desired behavior change
- main journey affected
- success signal
- constraints that eliminate otherwise attractive paths

If the frame is materially ambiguous, ask 1-3 high-information questions. If uncertainty is tolerable, state assumptions and proceed.

Run two conditional checkpoints:

- What is the largest consequential omission in the current framing?
- What is the weakest material assumption separating the strongest options?

Surface only answers that change the option set or recommendation. Do not add generic blind-spot sections.

## Generate A Useful Portfolio

Generate as many options as the decision needs, usually 3-6. Stop when another idea would only rename an existing mechanism.

Consider these path types when relevant:

- direct implementation of the requested feature
- redesign of the surrounding workflow or information architecture
- a smaller solution that captures most of the value
- no-build use of existing behavior, defaults, copy, operations, education, or removal
- a bounded reversible experiment that tests the key assumption
- a more ambitious system or product direction when its extra value justifies the cost

Do not force every path type into every answer. Each included option must differ in mechanism, user experience, evidence strategy, or commitment level.

For each option, explain:

- how it produces the desired outcome
- effect on the main journey and adjacent steps
- cognitive or operational cost
- trust, consistency, and reversibility
- effort and dependencies at a decision-ready level
- weakest assumption and cheapest useful validation
- what would make the option a bad choice

## Compare And Recommend

Evaluate options in this default order:

1. Core user value
2. Main journey experience
3. Simplicity and cognitive cost
4. Consistency and trust
5. Business outcome
6. Feature richness
7. Technical elegance

Use evidence quality and reversibility to break close decisions. Use novelty only as a final tie-breaker when two options are otherwise comparable.

Finish with a clear recommendation:

- preferred path and why
- strongest alternative and when it would win
- largest unresolved assumption
- cheapest next validation
- evidence that would change the recommendation
- user decision needed before planning

The recommendation may be "do not build this feature". The user retains the final direction decision.

## Reversible Experiment Option

When an experiment is among the strongest paths, define enough to judge it:

- hypothesis
- smallest test and bounded cohort or fixture
- success and failure signals
- observation window
- rollback or shutoff
- post-result recommendation

Do not call a broad staged build or irreversible rollout an experiment. A product experiment affecting users, data, traffic, pricing, cost, live services, or external state needs a separately confirmed Product Experiment Capsule and explicit `$work` before execution; broad experimental latitude is not enough.

## Output Shape

Use natural headings and proportional detail. A typical response can be:

```text
目标重述：
...

最值得比较的路径：

1. 路径名
   核心机制：...
   用户旅程影响：...
   主要代价：...
   最脆弱假设：...
   最小验证：...

2. ...

我的建议：
...

需要你决定：
...
```

Do not include empty fields, a mandatory option count, generation-likelihood scores, or rarity labels.

## Quality Check

- Do the options use different levers rather than cosmetic variations?
- Does at least one option challenge the requested feature when evidence warrants it?
- Are smaller, no-build, or experiment paths included only when genuinely viable?
- Is the main journey more important than local feature richness?
- Are assumptions and validation specific enough to change a decision?
- Is the recommendation clear while the final choice remains with the user?
