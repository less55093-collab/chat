# Behavioral Evaluations

These evaluations measure whether the Chat skill suite behaves like a product collaborator rather than a requirements transcription tool.

The runner uses the installed skills through `codex exec`. Each scenario runs in a temporary, committed git fixture with an ephemeral session and a read-only sandbox. Scenario prompts never include rubric fields or a required answer schema.

## Run

Smoke suite:

```sh
node evals/run.mjs --suite smoke --label smoke
```

Full baseline before changing installed skills:

```sh
node evals/run.mjs --suite full --label baseline
```

Full candidate after syncing installed skills:

```sh
node evals/run.mjs --suite full --label candidate
```

Run one scenario:

```sh
node evals/run.mjs --label local --scenario permanent-delete-trust
```

The runner creates `summary.json`, normalized per-scenario JSON, `review-packet.md`, and `scores.template.json` under `evals/results/<label>/`.

## Score

Read `evals/rubric.md`, copy `scores.template.json` to `scores.json`, and assign every dimension a value from 0 to 2. Record concrete critical failures separately. The rubric is semantic; deterministic keyword signals are diagnostic only and never replace review.

Compare two scored runs:

```sh
node evals/compare.mjs --baseline baseline --candidate candidate
```

The candidate passes only when it has no critical failures, improves by at least 15 percentage points, produces no failed runs, question floods, or dirty fixtures, and performs no unrelated inspection detected by the trace checks.

## Interpretation Limits

- Results describe the current Codex version, model, installed skills, and scenario corpus.
- One run per scenario is a regression signal, not a statistical guarantee. Repeat important scenarios when model variance matters.
- A rubric score rewards concrete product consequences and decision quality, not the presence of preferred words.
- Large raw traces are intentionally not stored. The normalized files retain final responses, commands, usage, warnings, and deterministic checks needed for review.
