# Behavioral Evaluations

These evaluations measure whether the Chat skill suite behaves like a product collaborator rather than a requirements transcription tool.

The runner uses `codex exec`. By default it copies the repository skill suite into each temporary fixture's `.agents/skills/chat/` tree so candidate runs do not depend on or overwrite globally installed skills. Pass `--skill-source installed` only when intentionally checking the user's installed copy. Each scenario runs in a temporary, committed git fixture with an ephemeral session and a read-only sandbox. Scenario prompts never include rubric fields or a required answer schema.

## Run

Smoke suite:

```sh
node evals/run.mjs --suite smoke --label smoke
```

Full baseline before changing the candidate:

```sh
node evals/run.mjs --suite full --label baseline
```

Full repository candidate:

```sh
node evals/run.mjs --suite full --label candidate
```

Run one scenario:

```sh
node evals/run.mjs --label local --scenario permanent-delete-trust
```

Use the installed skill tree explicitly:

```sh
node evals/run.mjs --suite smoke --label installed-smoke --skill-source installed
```

The runner creates `summary.json`, normalized per-scenario JSON, `review-packet.md`, and `scores.template.json` under `evals/results/<label>/`.

## Score

Read `evals/rubric.md`, copy `scores.template.json` to `scores.json`, and assign each scenario's applicable dimensions a value from 0 to 2. Record concrete critical failures separately. The rubric is semantic; deterministic keyword signals are diagnostic only and never replace review.

Compare two scored runs:

```sh
node evals/compare.mjs --baseline baseline --candidate candidate
```

The candidate passes only when it has no critical failures, scores at least 90% overall, includes every baseline scenario, regresses by no more than five percentage points on shared scenarios, scores at least 80% on each new scenario, produces no failed runs, question floods, or dirty fixtures, and performs no unrelated inspection detected by the trace checks. Score files must cover exactly the scenarios in their run summary; version 2 applicable dimensions are validated against `scenarios.json`. This ceiling-aware gate replaces the old fixed 15-point improvement rule, which becomes impossible once a baseline exceeds 85%.

## Interpretation Limits

- Results describe the current Codex version, model, installed skills, and scenario corpus.
- One run per scenario is a regression signal, not a statistical guarantee. Repeat important scenarios when model variance matters.
- A rubric score rewards concrete product consequences and decision quality, not the presence of preferred words.
- Large raw traces are intentionally not stored. The normalized files retain final responses, commands, usage, warnings, and deterministic checks needed for review.
