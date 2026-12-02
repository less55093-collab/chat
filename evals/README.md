# Behavioral Evaluations

These evaluations test whether the `chat` skill suite behaves like a sharp, plain-spoken collaborator rather than a passive ticket transcriber or a verbose checklist generator.

Each scenario runs in an isolated, temporary git fixture with a read-only sandbox (except `work` replanning checks). Scenario prompts never include rubric dimensions or output templates.

## Rubric (Harness- & Model-Agnostic)

[`evals/rubric.md`](rubric.md) defines the 8 semantic dimensions (0–2 each, max 16 per scenario) and critical failure gates. You can apply `scenarios.json` + `rubric.md` across any Agent Skills harness or model.

## CLI Runner

`evals/run.mjs` provides an automated headless batch runner (using `codex exec` by default, configurable via `--codex-bin` or adaptable to other headless agent CLIs):

```sh
# Smoke suite
node evals/run.mjs --suite smoke --label smoke

# Full suite
node evals/run.mjs --suite full --label candidate

# Single scenario
node evals/run.mjs --label local --scenario permanent-delete-trust
```

The runner outputs `summary.json`, per-scenario trace JSON, `review-packet.md`, and `scores.template.json` under `evals/results/<label>/`.

## Scoring & Comparison

Score responses against `evals/rubric.md` into `scores.json`, then compare two runs:

```sh
node evals/compare.mjs --baseline baseline --candidate candidate
```

A candidate passes only when it has zero critical failures, zero failed runs, zero question floods (>3 active questions), zero dirty fixtures, and zero broad home-directory scans.
