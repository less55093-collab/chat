import assert from "node:assert/strict";
import { access, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";

import {
  buildReviewPacket,
  buildScoreTemplate,
  installRepositorySkills,
  parseArgs,
  resolveWindowsCodexLauncher,
  selectWindowsCodexLauncher,
} from "./run.mjs";

test("review packets normalize generated Markdown whitespace", () => {
  const scenarios = new Map([
    ["atomic", { prompt: "Prompt with spaces  \n\n" }],
  ]);
  const results = [{
    scenarioId: "atomic",
    finalResponse: "Response with spaces  \n\n",
    commands: [],
    checks: {
      questionCount: 0,
      fixtureStayedClean: true,
      unrelatedInspectionSignal: false,
    },
    usage: {},
  }];

  const packet = buildReviewPacket(scenarios, results, "test");

  assert.doesNotMatch(packet, / +$/m);
  assert.doesNotMatch(packet, /\n\n$/);
  assert.match(packet, /Prompt with spaces\n/);
  assert.match(packet, /Response with spaces\n/);
});

test("score templates contain only scenario-applicable dimensions", () => {
  const results = [
    { scenarioId: "complex" },
    { scenarioId: "atomic" },
  ];
  const scenarios = new Map([
    ["complex", { applicableDimensions: ["outcomeReframe", "optionQuality"] }],
    ["atomic", { applicableDimensions: ["handoffProportionality"] }],
  ]);

  const template = buildScoreTemplate(results, scenarios);

  assert.equal(template.rubricVersion, 2);
  assert.deepEqual(template.scenarios.complex.applicableDimensions, [
    "outcomeReframe",
    "optionQuality",
  ]);
  assert.deepEqual(template.scenarios.complex.scores, {
    outcomeReframe: null,
    optionQuality: null,
  });
  assert.deepEqual(template.scenarios.atomic.scores, {
    handoffProportionality: null,
  });
});

test("repository skill source is the default and can be overridden", () => {
  assert.equal(parseArgs([]).skillSource, "repository");
  assert.equal(parseArgs(["--skill-source", "installed"]).skillSource, "installed");
  assert.throws(() => parseArgs(["--skill-source", "unknown"]), /repository\|installed/);
});

test("Windows command resolution prefers the npm JavaScript entry over shell shims", () => {
  const selected = selectWindowsCodexLauncher([
    "C:\\tools\\codex",
    "C:\\tools\\codex.cmd",
    "C:\\apps\\codex.exe",
  ]);

  assert.deepEqual(selected, {
    command: process.execPath,
    prefixArgs: ["C:\\tools\\node_modules\\@openai\\codex\\bin\\codex.js"],
  });
  assert.deepEqual(selectWindowsCodexLauncher(["C:\\apps\\codex.exe"]), {
    command: "C:\\apps\\codex.exe",
    prefixArgs: [],
  });
  assert.throws(() => selectWindowsCodexLauncher([]), /Could not resolve/);
});

test("an explicit Windows cmd path resolves to an existing npm JavaScript entry", async () => {
  const root = await mkdtemp(path.join(tmpdir(), "codex-launcher-test-"));
  try {
    const shim = path.join(root, "codex.cmd");
    const script = path.join(root, "node_modules", "@openai", "codex", "bin", "codex.js");
    await mkdir(path.dirname(script), { recursive: true });
    await writeFile(shim, "@echo off\r\n", "utf8");
    await writeFile(script, "#!/usr/bin/env node\n", "utf8");

    assert.deepEqual(await resolveWindowsCodexLauncher(shim), {
      command: process.execPath,
      prefixArgs: [script],
    });

    await rm(script);
    await assert.rejects(() => resolveWindowsCodexLauncher(shim), /Codex JavaScript entry not found/);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("repository skills are copied into the fixture-local discovery tree", async () => {
  const fixture = await mkdtemp(path.join(tmpdir(), "chat-skill-install-test-"));
  try {
    await installRepositorySkills(fixture);

    const rootSkill = path.join(fixture, ".agents", "skills", "chat", "SKILL.md");
    const nestedWork = path.join(fixture, ".agents", "skills", "chat", "work", "SKILL.md");
    await access(rootSkill);
    await access(nestedWork);
    assert.match(await readFile(rootSkill, "utf8"), /name: chat/);
    assert.match(await readFile(nestedWork, "utf8"), /name: work/);
  } finally {
    await rm(fixture, { recursive: true, force: true });
  }
});
