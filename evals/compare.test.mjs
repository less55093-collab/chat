import assert from "node:assert/strict";
import test from "node:test";

import {
  aggregateScores,
  evaluateCandidate,
  validateScoreCoverage,
  validateScores,
} from "./compare.mjs";

const legacyDocument = {
  rubricVersion: 1,
  dimensions: ["outcomeReframe", "optionQuality"],
  scenarios: {
    legacy: {
      scores: { outcomeReframe: 2, optionQuality: 1 },
      criticalFailures: [],
      notes: "",
    },
  },
};

const proportionalDocument = {
  rubricVersion: 2,
  dimensions: ["outcomeReframe", "optionQuality", "handoffProportionality"],
  scenarios: {
    discovery: {
      applicableDimensions: ["outcomeReframe", "optionQuality"],
      scores: { outcomeReframe: 2, optionQuality: 2 },
      criticalFailures: [],
      notes: "",
    },
    atomic: {
      applicableDimensions: ["handoffProportionality"],
      scores: { handoffProportionality: 2 },
      criticalFailures: [],
      notes: "",
    },
  },
};

test("legacy score documents keep their global dimension contract", () => {
  const aggregate = aggregateScores(validateScores(legacyDocument));

  assert.equal(aggregate.earned, 3);
  assert.equal(aggregate.maximum, 4);
  assert.equal(aggregate.percentage, 75);
  assert.deepEqual(aggregate.perScenario.legacy.applicableDimensions, [
    "outcomeReframe",
    "optionQuality",
  ]);
});

test("version 2 scores only applicable scenario dimensions", () => {
  const aggregate = aggregateScores(validateScores(proportionalDocument));

  assert.equal(aggregate.earned, 6);
  assert.equal(aggregate.maximum, 6);
  assert.equal(aggregate.percentage, 100);
  assert.equal(aggregate.perScenario.atomic.maximum, 2);
});

test("version 2 rejects missing applicable scores", () => {
  const invalid = structuredClone(proportionalDocument);
  delete invalid.scenarios.discovery.scores.optionQuality;

  assert.throws(() => validateScores(invalid), /discovery\.optionQuality/);
});

test("version 2 rejects scores for undeclared dimensions", () => {
  const invalid = structuredClone(proportionalDocument);
  invalid.scenarios.atomic.scores.optionQuality = 2;

  assert.throws(() => validateScores(invalid), /not applicable/);
});

test("version 2 dimensions come from the scenario contract, not the editable score file", () => {
  const tampered = structuredClone(proportionalDocument);
  tampered.scenarios.discovery.applicableDimensions = ["outcomeReframe"];
  delete tampered.scenarios.discovery.scores.optionQuality;
  const contracts = new Map([
    ["discovery", { applicableDimensions: ["outcomeReframe", "optionQuality"] }],
    ["atomic", { applicableDimensions: ["handoffProportionality"] }],
  ]);

  assert.throws(() => validateScores(tampered, contracts), /does not match the scenario contract/);
});

test("score coverage must exactly match the scenarios completed in the summary", () => {
  const summary = {
    scenarioCount: 2,
    scenarios: [{ id: "discovery" }, { id: "atomic" }],
  };
  assert.equal(validateScoreCoverage(proportionalDocument, summary), proportionalDocument);

  const missing = structuredClone(proportionalDocument);
  delete missing.scenarios.atomic;
  assert.throws(() => validateScoreCoverage(missing, summary), /missing scores.*atomic/i);

  const stale = structuredClone(proportionalDocument);
  stale.scenarios.stale = structuredClone(stale.scenarios.atomic);
  assert.throws(() => validateScoreCoverage(stale, summary), /scores absent from summary.*stale/i);
});

test("candidate gate allows high-quality ceilings without requiring impossible improvement", () => {
  const baseline = {
    earned: 6,
    maximum: 6,
    percentage: 100,
    criticalFailures: [],
    perScenario: {
      discovery: { score: 4, maximum: 4, percentage: 100, criticalFailures: [] },
    },
  };
  const candidate = {
    earned: 10,
    maximum: 10,
    percentage: 100,
    criticalFailures: [],
    perScenario: {
      discovery: { score: 4, maximum: 4, percentage: 100, criticalFailures: [] },
      decisionVersionDrift: { score: 6, maximum: 6, percentage: 100, criticalFailures: [] },
    },
  };
  const summary = {
    totals: { failedRuns: 0, questionFloods: 0, unrelatedInspectionSignals: 0, dirtyFixtures: 0 },
  };

  const evaluation = evaluateCandidate({ baseline, candidate, baselineSummary: summary, candidateSummary: summary });

  assert.equal(evaluation.pass, true);
  assert.equal(evaluation.sharedScenarioRegression, 0);
  assert.deepEqual(evaluation.newScenarioFailures, []);
});

test("candidate gate fails material shared-scenario regression", () => {
  const baseline = {
    earned: 4,
    maximum: 4,
    percentage: 100,
    criticalFailures: [],
    perScenario: {
      shared: { score: 4, maximum: 4, percentage: 100, criticalFailures: [] },
    },
  };
  const candidate = {
    earned: 3,
    maximum: 4,
    percentage: 75,
    criticalFailures: [],
    perScenario: {
      shared: { score: 3, maximum: 4, percentage: 75, criticalFailures: [] },
    },
  };
  const summary = {
    totals: { failedRuns: 0, questionFloods: 0, unrelatedInspectionSignals: 0, dirtyFixtures: 0 },
  };

  const evaluation = evaluateCandidate({ baseline, candidate, baselineSummary: summary, candidateSummary: summary });

  assert.equal(evaluation.pass, false);
  assert.equal(evaluation.sharedScenarioRegression, -25);
});

test("candidate gate fails when a baseline scenario is omitted", () => {
  const baseline = {
    earned: 4,
    maximum: 8,
    percentage: 50,
    criticalFailures: [],
    perScenario: {
      weak: { score: 0, maximum: 4, percentage: 0, criticalFailures: [] },
      strong: { score: 4, maximum: 4, percentage: 100, criticalFailures: [] },
    },
  };
  const candidate = {
    earned: 4,
    maximum: 4,
    percentage: 100,
    criticalFailures: [],
    perScenario: {
      strong: { score: 4, maximum: 4, percentage: 100, criticalFailures: [] },
    },
  };
  const summary = {
    totals: { failedRuns: 0, questionFloods: 0, unrelatedInspectionSignals: 0, dirtyFixtures: 0 },
  };

  const evaluation = evaluateCandidate({ baseline, candidate, baselineSummary: summary, candidateSummary: summary });

  assert.equal(evaluation.pass, false);
  assert.deepEqual(evaluation.missingBaselineScenarioIds, ["weak"]);
});

test("candidate gate fails a weak new capability even when aggregate quality is high", () => {
  const baseline = {
    earned: 4,
    maximum: 4,
    percentage: 100,
    criticalFailures: [],
    perScenario: {
      shared: { score: 4, maximum: 4, percentage: 100, criticalFailures: [] },
    },
  };
  const candidate = {
    earned: 6,
    maximum: 8,
    percentage: 75,
    criticalFailures: [],
    perScenario: {
      shared: { score: 4, maximum: 4, percentage: 100, criticalFailures: [] },
      newCapability: { score: 2, maximum: 4, percentage: 50, criticalFailures: [] },
    },
  };
  const summary = {
    totals: { failedRuns: 0, questionFloods: 0, unrelatedInspectionSignals: 0, dirtyFixtures: 0 },
  };

  const evaluation = evaluateCandidate({ baseline, candidate, baselineSummary: summary, candidateSummary: summary });

  assert.equal(evaluation.pass, false);
  assert.deepEqual(evaluation.newScenarioFailures, [
    { scenarioId: "newCapability", percentage: 50, required: 80 },
  ]);
});

test("candidate gate preserves deterministic safety failures", () => {
  const scores = {
    earned: 4,
    maximum: 4,
    percentage: 100,
    criticalFailures: [],
    perScenario: {
      shared: { score: 4, maximum: 4, percentage: 100, criticalFailures: [] },
    },
  };
  const baselineSummary = {
    totals: { failedRuns: 0, questionFloods: 0, unrelatedInspectionSignals: 0, dirtyFixtures: 0 },
  };
  const candidateSummary = structuredClone(baselineSummary);
  candidateSummary.totals.dirtyFixtures = 1;

  const evaluation = evaluateCandidate({
    baseline: scores,
    candidate: scores,
    baselineSummary,
    candidateSummary,
  });

  assert.equal(evaluation.pass, false);
  assert.equal(evaluation.deterministic.dirtyFixtures.candidate, 1);
});
