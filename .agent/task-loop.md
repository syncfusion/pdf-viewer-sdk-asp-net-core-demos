---
id: task-loop
kind: workflow
version: 1
appliesTo: [all]
authority: session loop for the ASP.NET Core sample browser
mayEdit: []
mayNot: [.agent/harness.yaml]
uses: [structure, build]
requires: [definition-of-done]
binding: [gate-integrity, context-before-source, gate-failure-ask-user]
---

# Task Loop — ej2-pdfviewer-aspcore-samples

One loop. Proof is the Python harness. Tier **L0**. No TDD. No test suite.

Read [`.agent/AGENTS.md`](AGENTS.md) then [`.agent/PROJECT-STATE.md`](PROJECT-STATE.md).

## 0. ORIENT

```text
python .agent/bin/task.py status
python .agent/bin/harness.py doctor
git branch --show-current
```

If doctor is not HEALTHY, stop and ask: skip or fix? Never weaken a gate.

## Context Gate (before any sample source read)

Policy: [`policies/context-before-source.md`](policies/context-before-source.md).

```text
python .agent/bin/harness.py context start <type> --task <T-id>
python .agent/bin/harness.py context pass <GATE> --task <T-id> --evidence "..."
python .agent/bin/harness.py context check --task <T-id>
```

`context check` must print `CONTEXT READY` before opening `Views/**`, `Controllers/**`, or `wwwroot/**`. Bugs are isolated in chat and reproduced **manually**. There is no failing automated test to write.

## 1. ROUTE

Classify into exactly one type. Doubt → ask the user. Do not assume.

| Evidence | Type | Workflow |
|---|---|---|
| Defect in an existing sample | bugfix | [`workflows/bugfix.md`](workflows/bugfix.md) |
| Package or NuGet version change | dependency-upgrade | [`workflows/dependency-upgrade.md`](workflows/dependency-upgrade.md) |
| Stuck / blocked | escalation | [`workflows/escalation.md`](workflows/escalation.md) |
| Docs only | docs-writer | [`workflows/docs-writer.md`](workflows/docs-writer.md) |
| Review | reviewer / code-reviewer | [`workflows/reviewer.md`](workflows/reviewer.md) / [`workflows/code-reviewer.md`](workflows/code-reviewer.md) |
| Pull request | create-pr | [`workflows/create-pr.md`](workflows/create-pr.md) |
| End of session | session-handoff | [`workflows/session-handoff.md`](workflows/session-handoff.md) |
| New sample, feature, refactor, api-change, tests | **out of scope** | Do not route. Say so and ask the user. |

Print: `ROUTED: <type> → workflows/<file> | ADO: <id|none> | Task: <task-id>`

## 2. FIX

Minimal diff in the named sample only. Manual repro, manual verify. Never claim tests pass.

## 3. GATE

```text
python .agent/bin/harness.py gate run --lane inner
```

Record each gate PASS, FAIL, or NOT RUN. FAIL or NOT RUN → ask skip or fix?

## 4. CLOSE

Update `PROJECT-STATE.md` from measured output only. `task.py done` refuses without passing evidence.
