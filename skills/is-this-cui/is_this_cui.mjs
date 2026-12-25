#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { inspect } from "node:util";

const table = JSON.parse(readFileSync(new URL("transitions.json", import.meta.url), "utf8"));
const guards = new Map(table.guards.map(({ outcome, state, only_from }) => [
  outcome ?? state, new Set(only_from),
]));

class InvalidEvent extends Error {}
class InvalidArguments extends Error {}

const usage = "usage: is_this_cui.mjs [-h] [--json] [--table] [events ...]";
const options = ["--help", "--json", "--table"];

// The original CLI accepts one contiguous run of events, a -- separator,
// and unambiguous prefixes of long options.
function parseArguments(args) {
  const flags = new Set();
  const events = [];
  const unrecognized = [];
  let eventsEnded = false;
  let positionalOnly = false;

  for (const arg of args) {
    if (!positionalOnly && arg === "--") {
      positionalOnly = true;
      continue;
    }
    if (!positionalOnly && arg.startsWith("-") && arg !== "-" && !/^-\d*\.?\d+$/.test(arg)) {
      eventsEnded ||= events.length > 0;
      const [name] = arg.split("=", 1);
      const option = name === "-h" ? "--help" : options.find((flag) => flag.startsWith(name));
      if (!option) {
        unrecognized.push(arg);
        continue;
      }
      if (arg.includes("=")) {
        throw new InvalidArguments(`argument ${option}: ignored explicit argument ${inspect(arg.slice(name.length + 1))}`);
      }
      flags.add(option);
      if (option === "--help") return { flags, events };
    } else {
      (eventsEnded ? unrecognized : events).push(arg);
    }
  }
  if (unrecognized.length) {
    throw new InvalidArguments(`unrecognized arguments: ${unrecognized.join(" ")}`);
  }
  return { flags, events };
}

function allowed(at) {
  return Object.hasOwn(table.outcomes, at)
    ? [table.reopen.event]
    : Object.keys(table.states[at].on);
}

function run(events) {
  let at = table.start;
  let proposed = null;
  const trail = [];

  for (const event of events) {
    const isOutcome = Object.hasOwn(table.outcomes, at);
    if (!allowed(at).includes(event)) {
      if (isOutcome) {
        throw new InvalidEvent(`${inspect(at)} is an outcome; only ${inspect(table.reopen.event)} applies`);
      }
      throw new InvalidEvent(`${inspect(event)} does not answer ${inspect(at)}; expected one of ${formatList(allowed(at))}`);
    }

    const rule = isOutcome ? { ...table.reopen, to: table.start } : table.states[at].on[event];
    const to = rule.to === "$proposed" ? proposed : rule.to;
    if (guards.has(to) && !guards.get(to).has(at)) {
      throw new InvalidEvent(`Forbidden transition ${at} --${event}--> ${to}`);
    }

    const nextProposal = rule.proposed ?? (Object.hasOwn(table.states, to) ? proposed : null);
    if (to === "notice_open" && !Object.hasOwn(table.outcomes, nextProposal)) {
      throw new InvalidEvent(`Invalid proposal on ${at} --${event}--> ${to}`);
    }

    trail.push({ from: at, event, to, why: rule.why, cite: rule.cite });
    proposed = isOutcome ? null : nextProposal;
    at = to;
  }
  return { at, proposed, trail };
}

function tableMarkdown() {
  const rows = ["| State | Question | Event → next |", "|---|---|---|"];
  for (const [name, node] of Object.entries(table.states)) {
    const moves = Object.entries(node.on).map(([event, rule]) => {
      const target = rule.to === "$proposed" ? "the proposed status" : rule.to;
      const formatted = Object.hasOwn(table.states, target) ? `\`${target}\`` : `**${target}**`;
      return `\`${event}\` → ${formatted}`;
    });
    rows.push(`| \`${name}\` | ${node.question} | ${moves.join(". ")} |`);
  }
  return rows.join("\n");
}

function formatList(items) {
  return `[${items.map((item) => inspect(item)).join(", ")}]`;
}

function main() {
  const { flags, events } = parseArguments(process.argv.slice(2));
  if (flags.has("--help")) {
    console.log(`${usage}

Run one item through the is-this-cui state table.

positional arguments:
  events      events in order, starting from the first state

options:
  -h, --help  show this help message and exit
  --json      print the final state as JSON
  --table     print the state table as SKILL.md shows it`);
    return;
  }
  if (flags.has("--table")) {
    console.log(tableMarkdown());
    return;
  }

  const state = run(events);
  const { at, trail } = state;
  const status = Object.hasOwn(table.outcomes, at) ? at : (table.holding[at] ?? "undecided");
  if (flags.has("--json")) {
    const json = JSON.stringify({ ...state, status, next: allowed(at) }, null, 2);
    // Match the ASCII-escaped JSON emitted by the original runner.
    console.log(json.replace(/[^\x00-\x7e]/g, (char) => `\\u${char.charCodeAt(0).toString(16).padStart(4, "0")}`));
    return;
  }

  for (const { from, event, to, why, cite } of trail) {
    console.log(`${from} --${event}--> ${to}: ${why}${cite ? ` (${cite})` : ""}`);
  }
  console.log(`status: ${status}`);
  if (Object.hasOwn(table.states, at)) {
    console.log(`next: ${table.states[at].question} ${formatList(allowed(at))}`);
  }
}

try {
  main();
} catch (error) {
  if (error instanceof InvalidEvent) {
    console.error(`invalid: ${error.message}`);
  } else if (error instanceof InvalidArguments) {
    console.error(`${usage}\nis_this_cui.mjs: error: ${error.message}`);
  } else {
    throw error;
  }
  process.exitCode = 2;
}
