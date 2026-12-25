#!/usr/bin/env python3
"""Check the decision graph, its documented table and the installed script."""
import json
from pathlib import Path
import subprocess
import sys

HERE = Path(__file__).resolve().parent
SKILL = HERE.parent / "skills" / "is-this-cui"
OUTCOMES = {"Public", "Proprietary (own)", "Proprietary (third-party)", "FCI", "CUI"}
GUARDS = {
    "CUI": {"authority", "notice_open"},
    "authority": {"designated"},
    "notice_open": {"notify"},
}


def check_graph(table):
    states = table["states"]
    if set(table["outcomes"]) != OUTCOMES or OUTCOMES.intersection(states):
        raise ValueError("Unexpected or ambiguous outcomes")
    if table["start"] != "public":
        raise ValueError("Expected public as the first state")
    guards = {g.get("outcome", g.get("state")): set(g["only_from"]) for g in table["guards"]}
    for name, required in GUARDS.items():
        if guards.get(name) != required:
            raise ValueError(f"Missing or changed guard for {name}")

    reached = set()

    # Reopening an outcome starts a new run. Only walk one decision at a time.
    def walk(at, proposed, path):
        reached.add(at)
        if at in OUTCOMES:
            return 1
        if at not in states or at in path or not states[at]["on"]:
            raise ValueError(f"Unknown, cyclic or dead-end state {at!r} after {path}")
        count = 0
        for event, rule in states[at]["on"].items():
            target = proposed if rule["to"] == "$proposed" else rule["to"]
            if target in guards and at not in guards[target]:
                raise ValueError(f"Forbidden transition {at} --{event}--> {target}")
            proposal = rule.get("proposed", proposed)
            if target == "notice_open" and proposal not in OUTCOMES:
                raise ValueError(f"Invalid proposal on {at} --{event}--> {target}")
            count += walk(target, proposal, (*path, at))
        return count

    count = walk(table["start"], None, ())
    missing = (set(states) | OUTCOMES) - reached
    if missing:
        raise ValueError(f"Unreachable states or outcomes: {sorted(missing)}")
    return count


def run_script(*args, expected=0):
    result = subprocess.run(
        [sys.executable, str(SKILL / "is_this_cui.py"), *args],
        text=True, capture_output=True, timeout=10,
    )
    if result.returncode != expected:
        raise ValueError(f"{args}: expected exit {expected}, got {result.returncode} {result.stderr}")
    return result.stdout.strip()


def main():
    paths = check_graph(json.loads((SKILL / "transitions.json").read_text()))
    document = (SKILL / "SKILL.md").read_text()
    printed = run_script("--table")
    if not printed or f"\n{printed}\n\n" not in document:
        raise ValueError("Refresh the state table in SKILL.md with is_this_cui.py --table")

    traces = json.loads((HERE / "is_this_cui_traces.json").read_text())
    if not traces:
        raise ValueError("No regression traces")
    for trace in traces:
        events = trace["events"]
        result = json.loads(run_script("--json", *events))
        if result["status"] != trace["status"] or [t["event"] for t in result["trail"]] != events:
            raise ValueError(f"Unexpected result for {trace}: {result}")
    if run_script("public").splitlines()[-1] != "status: Public":
        raise ValueError("Unexpected plain text output")
    run_script("yes", expected=2)
    run_script("public", "nonpublic", expected=2)
    print(f"CUI checks passed: {paths} complete paths, {len(traces)} traces, table and CLI smoke tests")


if __name__ == "__main__":
    main()
