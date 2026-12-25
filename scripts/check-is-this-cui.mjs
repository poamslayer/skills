#!/usr/bin/env node
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const skill = new URL("../skills/is-this-cui/", import.meta.url);
const runner = fileURLToPath(new URL("is_this_cui.mjs", skill));
const outcomes = new Set(["Public", "Proprietary (own)", "Proprietary (third-party)", "FCI", "CUI"]);
const requiredGuards = new Map([
  ["CUI", new Set(["authority", "notice_open"])],
  ["authority", new Set(["designated"])],
  ["notice_open", new Set(["notify"])],
]);

function checkGraph(table) {
  const { start, states } = table;
  assert.deepEqual(new Set(Object.keys(table.outcomes)), outcomes, "Unexpected outcomes");
  assert.ok(Object.keys(states).every((state) => !outcomes.has(state)), "Ambiguous state and outcome");
  assert.equal(start, "public", "Expected public as the first state");
  const guards = new Map(table.guards.map(({ outcome, state, only_from }) => [
    outcome ?? state, new Set(only_from),
  ]));
  for (const [target, required] of requiredGuards) {
    assert.deepEqual(guards.get(target), required, `Missing or changed guard for ${target}`);
  }

  const reached = new Set();
  // Reopening an outcome starts a new run. Only walk one decision at a time.
  function walk(at, proposed, path) {
    reached.add(at);
    if (outcomes.has(at)) return 1;

    assert.ok(Object.hasOwn(states, at) && !path.includes(at) && Object.keys(states[at].on).length,
      `Unknown, cyclic or dead-end state ${at} after ${path.join(" → ")}`);

    let count = 0;
    for (const [event, rule] of Object.entries(states[at].on)) {
      const target = rule.to === "$proposed" ? proposed : rule.to;
      assert.ok(!guards.has(target) || guards.get(target).has(at),
        `Forbidden transition ${at} --${event}--> ${target}`);
      const proposal = rule.proposed ?? proposed;
      assert.ok(target !== "notice_open" || outcomes.has(proposal),
        `Invalid proposal on ${at} --${event}--> ${target}`);
      count += walk(target, proposal, [...path, at]);
    }
    return count;
  }

  const paths = walk(start, null, []);
  assert.deepEqual(reached, new Set([...Object.keys(states), ...outcomes]), "Unreachable states or outcomes");
  assert.equal(paths, 108, "Decision path count changed");
  return paths;
}

const subprocessOptions = { encoding: "utf8", timeout: 10_000 };
function runScript(...args) {
  return execFileSync(process.execPath, [runner, ...args], subprocessOptions).trim();
}

const paths = checkGraph(JSON.parse(readFileSync(new URL("transitions.json", skill), "utf8")));
const document = readFileSync(new URL("SKILL.md", skill), "utf8");
const printed = runScript("--table");
assert.ok(printed && document.includes(`\n${printed}\n\n`),
  "Refresh the state table in SKILL.md with node is_this_cui.mjs --table");

const traces = JSON.parse(readFileSync(new URL("is_this_cui_traces.json", import.meta.url), "utf8"));
assert.equal(traces.length, 14, "Regression trace count changed");
for (const trace of traces) {
  const result = JSON.parse(runScript("--json", ...trace.events));
  assert.equal(result.status, trace.status, `Unexpected status for ${trace.events.join(" ")}`);
  assert.deepEqual(result.trail.map(({ event }) => event), trace.events);
}
assert.equal(runScript("public").split("\n").at(-1), "status: Public");
assert.equal(runScript("--t"), printed);
assert.equal(JSON.parse(runScript("public", "--json")).status, "Public");
for (const args of [["yes"], ["public", "nonpublic"], ["--unknown"], ["nonpublic", "--json", "gov"]]) {
  const result = spawnSync(process.execPath, [runner, ...args], subprocessOptions);
  if (result.error) throw result.error;
  assert.equal(result.status, 2, `${args.join(" ")}: expected exit 2, got ${result.status} ${result.stderr}`);
}
console.log(`CUI checks passed: ${paths} complete paths, ${requiredGuards.size} guard invariants, ${traces.length} traces, table and CLI smoke tests`);
