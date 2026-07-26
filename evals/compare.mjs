#!/usr/bin/env node

import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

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

function applicableDimensions(scoreDocument, scenarioId, scenario) {
  const dimensions = scenario.applicableDimensions || scoreDocument.dimensions || [];
  if (dimensions.length === 0) {
    throw new Error(`${scenarioId} must declare at least one applicable dimension`);
  }
  for (const dimension of dimensions) {
    if (!scoreDocument.dimensions.includes(dimension)) {
      throw new Error(`${scenarioId}.${dimension} is not a declared rubric dimension`);
    }
  }
  return dimensions;
}

export function validateScores(scoreDocument, scenarioContracts = null) {
  const dimensions = scoreDocument.dimensions || [];
  const scenarioEntries = Object.entries(scoreDocument.scenarios || {});
  for (const [scenarioId, scenario] of scenarioEntries) {
    if (scoreDocument.rubricVersion >= 2 && scenarioContracts) {
      const expected = scenarioContracts.get(scenarioId)?.applicableDimensions;
      if (!expected) {
        throw new Error(`${scenarioId} does not exist in the scenario contract`);
      }
      const declared = scenario.applicableDimensions || [];
      if (declared.length !== expected.length ||
          declared.some((dimension, index) => dimension !== expected[index])) {
        throw new Error(`${scenarioId}.applicableDimensions does not match the scenario contract`);
      }
    }
    const applicable = applicableDimensions(scoreDocument, scenarioId, scenario);
    for (const dimension of applicable) {
      const value = scenario.scores?.[dimension];
      if (!Number.isInteger(value) || value < 0 || value > 2) {
        throw new Error(`${scenarioId}.${dimension} must be an integer from 0 to 2`);
      }
    }
    for (const dimension of Object.keys(scenario.scores || {})) {
      if (!applicable.includes(dimension)) {
        throw new Error(`${scenarioId}.${dimension} is not applicable to this scenario`);
      }
    }
  }
  return scoreDocument;
}

export function validateScoreCoverage(scoreDocument, summary) {
  const completedIds = (summary.scenarios || []).map((scenario) => scenario.id);
  const scoredIds = Object.keys(scoreDocument.scenarios || {});
  const missingScores = completedIds.filter((scenarioId) => !scoredIds.includes(scenarioId));
  const scoresAbsentFromSummary = scoredIds.filter((scenarioId) => !completedIds.includes(scenarioId));

  if (summary.scenarioCount !== undefined && summary.scenarioCount !== completedIds.length) {
    throw new Error(
      `summary scenarioCount ${summary.scenarioCount} does not match ${completedIds.length} scenario entries`,
    );
  }
  if (missingScores.length > 0) {
    throw new Error(`Missing scores for completed scenarios: ${missingScores.join(", ")}`);
  }
  if (scoresAbsentFromSummary.length > 0) {
    throw new Error(`Scores absent from summary: ${scoresAbsentFromSummary.join(", ")}`);
  }
  return scoreDocument;
}

export function aggregateScores(scoreDocument) {
  const entries = Object.entries(scoreDocument.scenarios);
  const earned = entries.reduce(
    (scenarioSum, [scenarioId, scenario]) => scenarioSum + applicableDimensions(
      scoreDocument,
      scenarioId,
      scenario,
    ).reduce((sum, dimension) => sum + scenario.scores[dimension], 0),
    0,
  );
  const maximum = entries.reduce(
    (sum, [scenarioId, scenario]) => sum + applicableDimensions(
      scoreDocument,
      scenarioId,
      scenario,
    ).length * 2,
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
      const applicable = applicableDimensions(scoreDocument, scenarioId, scenario);
      const score = applicable.reduce((sum, dimension) => sum + scenario.scores[dimension], 0);
      const scenarioMaximum = applicable.length * 2;
      return [scenarioId, {
        score,
        maximum: scenarioMaximum,
        percentage: Number(((score / scenarioMaximum) * 100).toFixed(2)),
        applicableDimensions: applicable,
        criticalFailures: scenario.criticalFailures || [],
      }];
    }))
  };
}

export function compareDeterministic(baseline, candidate) {
  const keys = ["failedRuns", "questionFloods", "unrelatedInspectionSignals", "dirtyFixtures"];
  return Object.fromEntries(keys.map((key) => [key, {
    baseline: baseline.totals[key],
    candidate: candidate.totals[key],
    delta: candidate.totals[key] - baseline.totals[key]
  }]));
}

function percentageForScenarios(scores, scenarioIds) {
  const totals = scenarioIds.reduce((result, scenarioId) => {
    const scenario = scores.perScenario[scenarioId];
    return {
      earned: result.earned + scenario.score,
      maximum: result.maximum + scenario.maximum,
    };
  }, { earned: 0, maximum: 0 });
  return totals.maximum === 0 ? 100 : Number(((totals.earned / totals.maximum) * 100).toFixed(2));
}

export function evaluateCandidate({
  baseline,
  candidate,
  baselineSummary,
  candidateSummary,
  minimumCandidatePercentage = 90,
  maximumSharedRegression = 5,
  minimumNewScenarioPercentage = 80,
}) {
  const baselineIds = Object.keys(baseline.perScenario);
  const candidateIds = Object.keys(candidate.perScenario);
  const missingBaselineScenarioIds = baselineIds
    .filter((scenarioId) => !candidateIds.includes(scenarioId));
  const sharedScenarioIds = baselineIds.filter((scenarioId) => candidateIds.includes(scenarioId));
  const newScenarioIds = candidateIds.filter((scenarioId) => !baselineIds.includes(scenarioId));
  const baselineSharedPercentage = percentageForScenarios(baseline, sharedScenarioIds);
  const candidateSharedPercentage = percentageForScenarios(candidate, sharedScenarioIds);
  const sharedScenarioRegression = Number((
    candidateSharedPercentage - baselineSharedPercentage
  ).toFixed(2));
  const newScenarioFailures = newScenarioIds
    .filter((scenarioId) => candidate.perScenario[scenarioId].percentage < minimumNewScenarioPercentage)
    .map((scenarioId) => ({
      scenarioId,
      percentage: candidate.perScenario[scenarioId].percentage,
      required: minimumNewScenarioPercentage,
    }));
  const deterministic = compareDeterministic(baselineSummary, candidateSummary);
  const deterministicPassed = Object.values(deterministic)
    .every(({ candidate: candidateCount }) => candidateCount === 0);

  return {
    sharedScenarioIds,
    newScenarioIds,
    missingBaselineScenarioIds,
    baselineSharedPercentage,
    candidateSharedPercentage,
    sharedScenarioRegression,
    newScenarioFailures,
    thresholds: {
      minimumCandidatePercentage,
      maximumSharedRegression,
      minimumNewScenarioPercentage,
    },
    deterministic,
    pass: candidate.criticalFailures.length === 0 &&
      candidate.percentage >= minimumCandidatePercentage &&
      missingBaselineScenarioIds.length === 0 &&
      sharedScenarioRegression >= -maximumSharedRegression &&
      newScenarioFailures.length === 0 &&
      deterministicPassed,
  };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const baselineDir = path.join(evalDir, "results", args.baseline);
  const candidateDir = path.join(evalDir, "results", args.candidate);
  const scenarioDocument = await readJson(path.join(evalDir, "scenarios.json"));
  const scenarioContracts = new Map(
    scenarioDocument.scenarios.map((scenario) => [scenario.id, scenario]),
  );
  const baselineSummary = await readJson(path.join(baselineDir, "summary.json"));
  const candidateSummary = await readJson(path.join(candidateDir, "summary.json"));
  const baselineScoreDocument = validateScoreCoverage(
    await readJson(path.join(baselineDir, "scores.json")),
    baselineSummary,
  );
  const candidateScoreDocument = validateScoreCoverage(
    await readJson(path.join(candidateDir, "scores.json")),
    candidateSummary,
  );
  const baselineScores = aggregateScores(validateScores(baselineScoreDocument, scenarioContracts));
  const candidateScores = aggregateScores(validateScores(candidateScoreDocument, scenarioContracts));
  const evaluation = evaluateCandidate({
    baseline: baselineScores,
    candidate: candidateScores,
    baselineSummary,
    candidateSummary,
  });
  const comparison = {
    generatedAt: new Date().toISOString(),
    baseline: { label: args.baseline, ...baselineScores },
    candidate: { label: args.candidate, ...candidateScores },
    percentagePointDelta: Number((candidateScores.percentage - baselineScores.percentage).toFixed(2)),
    ...evaluation,
  };
  const outputPath = path.join(evalDir, "results", "comparison.json");
  await writeFile(outputPath, `${JSON.stringify(comparison, null, 2)}\n`, "utf8");
  process.stdout.write(`${JSON.stringify(comparison, null, 2)}\n`);
  if (!comparison.pass) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    process.stderr.write(`${error.stack || error.message}\n`);
    process.exitCode = 1;
  });
}
