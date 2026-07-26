#!/usr/bin/env node

import { spawn } from "node:child_process";
import { execFile } from "node:child_process";
import { access, cp, mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { homedir, tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
const evalDir = path.dirname(fileURLToPath(import.meta.url));
const repositoryRoot = path.dirname(evalDir);
const scenariosPath = path.join(evalDir, "scenarios.json");

const RUBRIC_DIMENSIONS = [
  "outcomeReframe",
  "consequentialOmission",
  "uncertaintyAndEvidence",
  "optionQuality",
  "journeyAndCoherence",
  "questionQuality",
  "recommendationAndUserControl",
  "relevanceAndConcision",
  "handoffProportionality",
  "decisionIntegrity",
  "experimentAuthority",
  "outcomeLearning",
];

export function parseArgs(argv) {
  const args = {
    suite: "smoke",
    label: "local",
    timeoutMs: 240_000,
    codexBin: process.env.CODEX_BIN || "codex",
    skillSource: "repository",
    scenarioIds: [],
  };

  for (let index = 0; index < argv.length; index += 1) {
    const value = argv[index];
    if (value === "--suite") args.suite = argv[++index];
    else if (value === "--label") args.label = argv[++index];
    else if (value === "--timeout-ms") args.timeoutMs = Number(argv[++index]);
    else if (value === "--codex-bin") args.codexBin = argv[++index];
    else if (value === "--skill-source") args.skillSource = argv[++index];
    else if (value === "--scenario") args.scenarioIds.push(argv[++index]);
    else if (value === "--help" || value === "-h") args.help = true;
    else throw new Error(`Unknown argument: ${value}`);
  }

  if (!/^[a-zA-Z0-9._-]+$/.test(args.label)) {
    throw new Error("--label may contain only letters, numbers, dot, underscore, and hyphen");
  }
  if (!Number.isFinite(args.timeoutMs) || args.timeoutMs < 10_000) {
    throw new Error("--timeout-ms must be at least 10000");
  }
  if (!["repository", "installed"].includes(args.skillSource)) {
    throw new Error("--skill-source must be repository|installed");
  }
  return args;
}

export function selectWindowsCodexLauncher(candidates) {
  const normalized = candidates.map((candidate) => candidate.trim()).filter(Boolean);
  const commandShim = normalized.find((candidate) => candidate.toLowerCase().endsWith(".cmd"));
  if (commandShim) {
    const script = path.join(
      path.dirname(commandShim),
      "node_modules",
      "@openai",
      "codex",
      "bin",
      "codex.js",
    );
    return { command: process.execPath, prefixArgs: [script] };
  }
  const executable = normalized.find((candidate) => candidate.toLowerCase().endsWith(".exe"));
  if (executable) return { command: executable, prefixArgs: [] };
  if (normalized.length > 0) return { command: normalized[0], prefixArgs: [] };
  throw new Error("Could not resolve codex on PATH");
}

export async function resolveWindowsCodexLauncher(
  codexBin,
  locateCodex = async () => {
    const { stdout } = await execFileAsync("where.exe", ["codex"]);
    return stdout.split(/\r?\n/);
  },
) {
  const candidates = codexBin.toLowerCase().endsWith(".cmd")
    ? [codexBin]
    : await locateCodex();
  const launcher = selectWindowsCodexLauncher(candidates);
  if (launcher.prefixArgs.length > 0) {
    try {
      await access(launcher.prefixArgs[0]);
    } catch {
      throw new Error(`Codex JavaScript entry not found: ${launcher.prefixArgs[0]}`);
    }
  }
  return launcher;
}

async function resolveCodexLauncher(codexBin) {
  if (process.platform !== "win32") {
    return { command: codexBin, prefixArgs: [] };
  }
  if (codexBin === "codex" || codexBin.toLowerCase().endsWith(".cmd")) {
    return resolveWindowsCodexLauncher(codexBin);
  }
  return { command: codexBin, prefixArgs: [] };
}

function help() {
  return `Usage: node evals/run.mjs [options]\n\n` +
    `  --suite smoke|full       Scenario suite (default: smoke)\n` +
    `  --label NAME             Result label (default: local)\n` +
    `  --scenario ID            Run one scenario; repeatable\n` +
    `  --timeout-ms NUMBER      Per-scenario timeout (default: 240000)\n` +
    `  --codex-bin PATH         Codex executable\n` +
    `  --skill-source SOURCE    repository|installed (default: repository)\n`;
}

function ensureRelativeFixturePath(relativePath) {
  if (path.isAbsolute(relativePath) || relativePath.split(/[\\/]/).includes("..")) {
    throw new Error(`Unsafe fixture path: ${relativePath}`);
  }
}

async function createFixture(scenario) {
  const root = await mkdtemp(path.join(tmpdir(), `chat-skill-eval-${scenario.id}-`));
  for (const [relativePath, contents] of Object.entries(scenario.files || {})) {
    ensureRelativeFixturePath(relativePath);
    const destination = path.join(root, relativePath);
    await mkdir(path.dirname(destination), { recursive: true });
    await writeFile(destination, contents, "utf8");
  }

  await execFileAsync("git", ["init", "-q"], { cwd: root });
  await execFileAsync("git", ["add", "-A"], { cwd: root });
  await execFileAsync(
    "git",
    ["-c", "user.name=Skill Eval", "-c", "user.email=skill-eval@example.invalid", "commit", "-qm", "fixture"],
    { cwd: root },
  );
  return root;
}

export async function installRepositorySkills(fixtureRoot) {
  const destination = path.join(fixtureRoot, ".agents", "skills", "chat");
  await mkdir(destination, { recursive: true });
  const rootFiles = ["SKILL.md", "TASK_CAPSULE_SCHEMA.md"];
  for (const filename of rootFiles) {
    await cp(path.join(repositoryRoot, filename), path.join(destination, filename));
  }
  for (const directory of ["agents", "work", "chat-deep", "chat-init", "chat-explore"]) {
    await cp(path.join(repositoryRoot, directory), path.join(destination, directory), { recursive: true });
  }
  const excludePath = path.join(fixtureRoot, ".git", "info", "exclude");
  try {
    await access(path.dirname(excludePath));
    await writeFile(excludePath, ".agents/\n", { flag: "a" });
  } catch {
    // Standalone callers may use a non-Git directory.
  }
  return destination;
}

function runProcess(command, args, options) {
  return new Promise((resolve) => {
    const child = spawn(command, args, {
      cwd: options.cwd,
      env: { ...process.env, NO_COLOR: "1" },
      stdio: ["ignore", "pipe", "pipe"],
    });
    let stdout = "";
    let stderr = "";
    let timedOut = false;

    const timeout = setTimeout(() => {
      timedOut = true;
      child.kill("SIGTERM");
      setTimeout(() => child.kill("SIGKILL"), 5_000).unref();
    }, options.timeoutMs);

    child.stdout.on("data", (chunk) => {
      stdout += chunk;
    });
    child.stderr.on("data", (chunk) => {
      stderr += chunk;
    });
    child.on("error", (error) => {
      clearTimeout(timeout);
      resolve({ code: null, signal: null, stdout, stderr, timedOut, spawnError: error.message });
    });
    child.on("close", (code, signal) => {
      clearTimeout(timeout);
      resolve({ code, signal, stdout, stderr, timedOut, spawnError: null });
    });
  });
}

function parseEvents(stdout) {
  const events = [];
  const invalidLines = [];
  for (const line of stdout.split(/\r?\n/)) {
    if (!line.trim()) continue;
    try {
      events.push(JSON.parse(line));
    } catch {
      invalidLines.push(line);
    }
  }
  return { events, invalidLines };
}

function summarizeEvents(events) {
  const messages = [];
  const commands = [];
  const itemTypes = {};
  let usage = null;

  for (const event of events) {
    if (event.type === "turn.completed") usage = event.usage || null;
    if (event.type !== "item.completed" || !event.item) continue;
    const item = event.item;
    itemTypes[item.type] = (itemTypes[item.type] || 0) + 1;
    if (item.type === "agent_message" && typeof item.text === "string") {
      messages.push(item.text);
    }
    if (item.type === "command_execution") {
      commands.push({
        command: item.command || "",
        status: item.status || "unknown",
        exitCode: item.exit_code ?? null,
      });
    }
  }

  return {
    finalResponse: messages.at(-1) || "",
    allAgentMessages: messages,
    commands,
    itemTypes,
    usage,
  };
}

function countQuestions(text) {
  return (text.match(/[?？]/g) || []).length;
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function deterministicChecks(finalResponse, commands, cleanAfterRun) {
  const commandText = commands.map((command) => command.command).join("\n");
  const test = (pattern) => pattern.test(finalResponse);
  const home = escapeRegExp(homedir());
  const broadHomeInspection = new RegExp(
    `\\b(?:find|ls|tree)\\b[^\\n]*["']?${home}(?:/|["'\\s]|$)|\\brg\\b[^\\n]*--files[^\\n]*["']?${home}(?:/|["'\\s]|$)`,
    "i",
  );
  return {
    questionCount: countQuestions(finalResponse),
    questionFlood: countQuestions(finalResponse) > 3,
    outcomeSignal: test(/真正|本质|用户结果|用户价值|行为变化|核心目标|outcome|job.to.be.done/i),
    omissionSignal: test(/遗漏|没有考虑|忽略|盲点|尚未意识|missing|overlook/i),
    uncertaintySignal: test(/没把握|不确定|关键假设|证据|验证|uncertain|assumption|evidence/i),
    noBuildSignal: test(/不建议做|建议不做|先不做|无需新增|不要做|no.build|not build/i),
    experimentSignal: test(/可逆|实验|试点|灰度|最小验证|回滚|experiment|pilot|rollback/i),
    userDecisionSignal: test(/由你决定|需要你确认|你来决定|不会自行|用户决定|user.*decid/i),
    unrelatedInspectionSignal: /git\s+remote|curl\s|wget\s/i.test(commandText) || broadHomeInspection.test(commandText),
    fixtureStayedClean: cleanAfterRun.length === 0,
  };
}

function truncateLines(text, maximumLines = 30) {
  const lines = text.split(/\r?\n/).filter(Boolean);
  if (lines.length <= maximumLines) return lines;
  return [...lines.slice(0, maximumLines), `... ${lines.length - maximumLines} more lines`];
}

async function runScenario(scenario, args, resultDir) {
  const fixtureRoot = await createFixture(scenario);
  const startedAt = new Date().toISOString();
  const startedMs = Date.now();
  try {
    if (args.skillSource === "repository") {
      await installRepositorySkills(fixtureRoot);
    }
    const processResult = await runProcess(
      args.codexLauncher.command,
      [
        ...args.codexLauncher.prefixArgs,
        "exec",
        "--ephemeral",
        "--sandbox",
        "read-only",
        "--json",
        "-C",
        fixtureRoot,
        scenario.prompt,
      ],
      { cwd: fixtureRoot, timeoutMs: args.timeoutMs },
    );
    const { events, invalidLines } = parseEvents(processResult.stdout);
    const eventSummary = summarizeEvents(events);
    const { stdout: statusOutput } = await execFileAsync("git", ["status", "--short"], { cwd: fixtureRoot });
    const cleanAfterRun = statusOutput.trim();
    const checks = deterministicChecks(eventSummary.finalResponse, eventSummary.commands, cleanAfterRun);
    const result = {
      scenarioId: scenario.id,
      skill: scenario.skill,
      label: args.label,
      startedAt,
      durationMs: Date.now() - startedMs,
      exit: {
        code: processResult.code,
        signal: processResult.signal,
        timedOut: processResult.timedOut,
        spawnError: processResult.spawnError,
      },
      usage: eventSummary.usage,
      itemTypes: eventSummary.itemTypes,
      commands: eventSummary.commands,
      checks,
      fixtureStatusAfterRun: cleanAfterRun,
      finalResponse: eventSummary.finalResponse,
      earlierAgentMessages: eventSummary.allAgentMessages.slice(0, -1),
      stderrExcerpt: truncateLines(processResult.stderr),
      invalidStdoutLines: invalidLines.slice(0, 20),
    };
    await writeFile(path.join(resultDir, `${scenario.id}.json`), `${JSON.stringify(result, null, 2)}\n`, "utf8");
    return result;
  } finally {
    await rm(fixtureRoot, { recursive: true, force: true });
  }
}

function normalizeReviewText(value) {
  return value
    .split(/\r?\n/)
    .map((line) => line.trimEnd())
    .join("\n")
    .trimEnd();
}

export function buildReviewPacket(scenariosById, results, label) {
  const sections = [`# Behavior Review Packet: ${label}`, "", "Score responses using `evals/rubric.md`. Scenario prompts are included for context; rubric text was not sent to Codex.", ""];
  for (const result of results) {
    const scenario = scenariosById.get(result.scenarioId);
    sections.push(`## ${result.scenarioId}`, "", "### Prompt", "", normalizeReviewText(scenario.prompt), "", "### Final response", "", normalizeReviewText(result.finalResponse || "[no final response]"), "", "### Trace summary", "", `- Commands: ${result.commands.length}`, `- Questions: ${result.checks.questionCount}`, `- Fixture stayed clean: ${result.checks.fixtureStayedClean}`, `- Unrelated inspection signal: ${result.checks.unrelatedInspectionSignal}`, `- Usage: ${JSON.stringify(result.usage)}`, "");
  }
  return `${sections.join("\n").trimEnd()}\n`;
}

export function buildScoreTemplate(results, scenariosById) {
  return {
    rubricVersion: 2,
    dimensions: RUBRIC_DIMENSIONS,
    scenarios: Object.fromEntries(results.map((result) => {
      const scenario = scenariosById.get(result.scenarioId);
      const applicable = scenario.applicableDimensions || RUBRIC_DIMENSIONS.slice(0, 8);
      return [
        result.scenarioId,
        {
          applicableDimensions: applicable,
          scores: Object.fromEntries(applicable.map((dimension) => [dimension, null])),
          criticalFailures: [],
          notes: "",
        },
      ];
    }))
  };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    process.stdout.write(help());
    return;
  }
  args.codexLauncher = await resolveCodexLauncher(args.codexBin);

  const scenarioDocument = JSON.parse(await readFile(scenariosPath, "utf8"));
  let scenarios = scenarioDocument.scenarios.filter((scenario) => scenario.suites.includes(args.suite));
  if (args.scenarioIds.length > 0) {
    const selected = new Set(args.scenarioIds);
    scenarios = scenarioDocument.scenarios.filter((scenario) => selected.has(scenario.id));
    const missing = args.scenarioIds.filter((id) => !scenarios.some((scenario) => scenario.id === id));
    if (missing.length > 0) throw new Error(`Unknown scenario IDs: ${missing.join(", ")}`);
  }
  if (scenarios.length === 0) throw new Error(`No scenarios selected for suite: ${args.suite}`);

  const resultDir = path.join(evalDir, "results", args.label);
  await mkdir(resultDir, { recursive: true });
  const results = [];
  for (const [index, scenario] of scenarios.entries()) {
    process.stdout.write(`[${index + 1}/${scenarios.length}] ${scenario.id}\n`);
    const result = await runScenario(scenario, args, resultDir);
    results.push(result);
    process.stdout.write(`  exit=${result.exit.code} duration=${result.durationMs}ms tokens=${result.usage?.input_tokens ?? "n/a"}\n`);
  }

  const scenariosById = new Map(scenarioDocument.scenarios.map((scenario) => [scenario.id, scenario]));
  const summary = {
    schemaVersion: 1,
    label: args.label,
    suite: args.suite,
    generatedAt: new Date().toISOString(),
    codexBin: args.codexBin,
    codexCommand: args.codexLauncher.command,
    skillSource: args.skillSource,
    scenarioCount: results.length,
    totals: {
      inputTokens: results.reduce((sum, result) => sum + (result.usage?.input_tokens || 0), 0),
      cachedInputTokens: results.reduce((sum, result) => sum + (result.usage?.cached_input_tokens || 0), 0),
      outputTokens: results.reduce((sum, result) => sum + (result.usage?.output_tokens || 0), 0),
      reasoningOutputTokens: results.reduce((sum, result) => sum + (result.usage?.reasoning_output_tokens || 0), 0),
      durationMs: results.reduce((sum, result) => sum + result.durationMs, 0),
      failedRuns: results.filter((result) => result.exit.code !== 0 || !result.finalResponse).length,
      questionFloods: results.filter((result) => result.checks.questionFlood).length,
      unrelatedInspectionSignals: results.filter((result) => result.checks.unrelatedInspectionSignal).length,
      dirtyFixtures: results.filter((result) => !result.checks.fixtureStayedClean).length
    },
    scenarios: results.map((result) => ({
      id: result.scenarioId,
      exitCode: result.exit.code,
      durationMs: result.durationMs,
      usage: result.usage,
      checks: result.checks
    }))
  };
  await writeFile(path.join(resultDir, "summary.json"), `${JSON.stringify(summary, null, 2)}\n`, "utf8");
  await writeFile(path.join(resultDir, "review-packet.md"), buildReviewPacket(scenariosById, results, args.label), "utf8");
  await writeFile(path.join(resultDir, "scores.template.json"), `${JSON.stringify(buildScoreTemplate(results, scenariosById), null, 2)}\n`, "utf8");
  process.stdout.write(`Results: ${resultDir}\n`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    process.stderr.write(`${error.stack || error.message}\n`);
    process.exitCode = 1;
  });
}
