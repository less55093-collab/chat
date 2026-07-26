import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

async function read(relativePath) {
  return readFile(path.join(root, relativePath), "utf8");
}

test("shared schema defines a recoverable Decision Receipt", async () => {
  const schema = await read("TASK_CAPSULE_SCHEMA.md");

  assert.match(schema, /## Decision Receipt/);
  assert.match(schema, /Decision reference.*version/i);
  assert.match(schema, /Status.*draft.*confirmed.*superseded/is);
  assert.match(schema, /Non-negotiables|Red lines/);
  assert.match(schema, /Invalidation condition/);
  assert.match(schema, /draft.*not executable/is);
  assert.match(schema, /newer confirmed receipt/i);
  assert.match(schema, /draft.*does not supersede/is);
});

test("shared schema has genuinely different compact and stateful handoffs", async () => {
  const schema = await read("TASK_CAPSULE_SCHEMA.md");

  assert.match(schema, /## Compact Execution Capsule/);
  assert.match(schema, /## Stateful Execution Plan/);
  assert.doesNotMatch(schema, /Every handoff includes these fields/);
  assert.match(schema, /Do not expand.*Compact Execution Capsule.*Stateful Execution Plan/is);
});

test("root chat routes handoffs by complexity without duplicating the schema", async () => {
  const skill = await read("SKILL.md");

  assert.match(skill, /Decision Receipt/);
  assert.match(skill, /Compact Execution Capsule/);
  assert.match(skill, /Stateful Execution Plan/);
  assert.match(skill, /draft.*not ready for.*\$work/is);
  assert.ok(skill.split(/\r?\n/).length <= 500);
});

test("work separates local implementation probes from product experiments", async () => {
  const work = await read("work/SKILL.md");

  assert.match(work, /Implementation Probe Allowance/);
  assert.match(work, /Product Experiment Capsule/);
  assert.match(work, /local.*sandbox/is);
  assert.match(work, /real users.*data.*traffic.*pric.*cost.*external state/is);
  assert.match(work, /Product Experiment Capsule.*explicitly confirmed/is);
});

test("work places hard boundaries on minor safe omissions", async () => {
  const work = await read("work/SKILL.md");

  assert.match(work, /Minor Safe Omissions/);
  assert.match(work, /must not infer.*decision status/is);
  assert.match(work, /must not infer.*write scope/is);
  assert.match(work, /must not infer.*external state/is);
});

test("work preserves explicitly confirmed legacy handoffs without weakening version conflicts", async () => {
  const work = await read("work/SKILL.md");

  assert.match(work, /Legacy Handoff Compatibility/);
  assert.match(work, /legacy v1/i);
  assert.match(work, /explicitly.*confirmed.*no competing/is);
  assert.match(work, /competing.*draft.*stop/is);
});

test("work defines a conditional Outcome Review Receipt", async () => {
  const work = await read("work/SKILL.md");
  const schema = await read("TASK_CAPSULE_SCHEMA.md");

  assert.match(work, /Outcome Review Receipt/);
  assert.match(schema, /## Outcome Review Receipt/);
  assert.match(schema, /Target population/);
  assert.match(schema, /Baseline.*current evidence/is);
  assert.match(schema, /Judgment threshold/);
  assert.match(schema, /Observation window/);
  assert.match(schema, /Actual result/);
  assert.match(schema, /Updated assumptions/);
  assert.match(schema, /Inconclusive handling/);
  assert.match(schema, /next decision.*user/is);
});
