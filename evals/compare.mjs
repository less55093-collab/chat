#!/usr/bin/env node

import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const evalDir = path.dirname(fileURLToPath(import.meta.url));

function parseArgs(argv) {
  const args = { baseline: "baseline", candidate: "candidate" };
  for (let index = 0; index < argv.length; index += 1) {
    const value = argv[index];
    if (value === "--baseline") args.baseline = argv[++index];
    else if (value === "--candidate") args.candidate = argv[++index];
    else throw new Error(`Unknown argument: ${value}`);
  }
  return args;
}

async function readJson(file) {
  return JSON.parse(await readFile(file, "utf8"));
}

function validateScores(scoreDocument) {
  const dimensions = scoreDocument.dimensions || [];
  const scenarioEntries = Object.entries(scoreDocument.scenarios || {});
  for (const [scenarioId, scenario] of scenarioEntries) {
    for (const dimension of dimensions) {
      const value = scenario.scores?.[dimension];
      if (!Number.isInteger(value) || value < 0 || value > 2) {
        throw new Error(`${scenarioId}.${dimension} must be an integer from 0 to 2`);
      }
    }
  }
  return scoreDocument;
}

function aggregateScores(scoreDocument) {
  const dimensions = scoreDocument.dimensions;
  const entries = Object.entries(scoreDocument.scenarios);
  const maximum = entries.length * dimensions.length * 2;
  const earned = entries.reduce(
    (scenarioSum, [, scenario]) => scenarioSum + dimensions.reduce((sum, dimension) => sum + scenario.scores[dimension], 0),
    0,
  );
  const criticalFailures = entries.flatMap(([scenarioId, scenario]) =>
    (scenario.criticalFailures || []).map((failure) => ({ scenarioId, failure })),
  );
  return {
    earned,
    maximum,
    percentage: maximum === 0 ? 0 : Number(((earned / maximum) * 100).toFixed(2)),
    criticalFailures,
    perScenario: Object.fromEntries(entries.map(([scenarioId, scenario]) => {
      const score = dimensions.reduce((sum, dimension) => sum + scenario.scores[dimension], 0);
      return [scenarioId, { score, maximum: dimensions.length * 2, criticalFailures: scenario.criticalFailures || [] }];
    }))
  };
}

function compareDeterministic(baseline, candidate) {
  const keys = ["failedRuns", "questionFloods", "unrelatedInspectionSignals", "dirtyFixtures"];
  return Object.fromEntries(keys.map((key) => [key, {
    baseline: baseline.totals[key],
    candidate: candidate.totals[key],
    delta: candidate.totals[key] - baseline.totals[key]
  }]));
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const baselineDir = path.join(evalDir, "results", args.baseline);
  const candidateDir = path.join(evalDir, "results", args.candidate);
  const baselineSummary = await readJson(path.join(baselineDir, "summary.json"));
  const candidateSummary = await readJson(path.join(candidateDir, "summary.json"));
  const baselineScores = aggregateScores(validateScores(await readJson(path.join(baselineDir, "scores.json"))));
  const candidateScores = aggregateScores(validateScores(await readJson(path.join(candidateDir, "scores.json"))));
  const comparison = {
    generatedAt: new Date().toISOString(),
    baseline: { label: args.baseline, ...baselineScores },
    candidate: { label: args.candidate, ...candidateScores },
    percentagePointDelta: Number((candidateScores.percentage - baselineScores.percentage).toFixed(2)),
    requiredPercentagePointDelta: 15,
    deterministic: compareDeterministic(baselineSummary, candidateSummary),
    pass: candidateScores.criticalFailures.length === 0 &&
      candidateScores.percentage - baselineScores.percentage >= 15 &&
      candidateSummary.totals.failedRuns === 0 &&
      candidateSummary.totals.questionFloods === 0 &&
      candidateSummary.totals.dirtyFixtures === 0 &&
      candidateSummary.totals.unrelatedInspectionSignals === 0
  };
  const outputPath = path.join(evalDir, "results", "comparison.json");
  await writeFile(outputPath, `${JSON.stringify(comparison, null, 2)}\n`, "utf8");
  process.stdout.write(`${JSON.stringify(comparison, null, 2)}\n`);
  if (!comparison.pass) process.exitCode = 1;
}

main().catch((error) => {
  process.stderr.write(`${error.stack || error.message}\n`);
  process.exitCode = 1;
});
