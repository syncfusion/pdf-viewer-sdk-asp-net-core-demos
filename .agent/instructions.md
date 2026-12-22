## PR, branch and commit standard

Applies from the start of every task. Not a Context Gate step.
`<ID>` is the ADO work item id, digits only. If unsure, ask. Never leave XXXXX.
The repo CI fails if any of these deviate.

- Bug: branch `EJ2-<ID>` | commit `"<ID>: <summary>"` | title `Bug(<ID>): <title>` | body = `.agent/pr-templates/bug.md` as-is
- Feature: branch `EJ2-<ID>` | commit `"<ID>: <summary>"` | title `Feature(<ID>): <title>` | body = `.agent/pr-templates/feature.md` as-is
- General: branch `docs/<name>` | commit `"docs: <summary>"` | title = short description

If the working branch is not `EJ2-<ID>` for a bug or feature, say the CI naming check will fail and ask whether to rename. Do not rename silently.


# Agent Instructions — ej2-pdfviewer-aspcore-samples

Evidence-backed harness. Tier L0. No test suite. Never claim tests pass.

## Entry order

1. [`.agent/AGENTS.md`](AGENTS.md)
2. [`.agent/task-loop.md`](task-loop.md)
3. [`.agent/PROJECT-STATE.md`](PROJECT-STATE.md)
4. This file

## Scope

In scope: bugfix, dependency-upgrade, escalation, docs-writer, reviewer, code-reviewer, create-pr, session-handoff.

Out of scope: new sample, feature, refactor, api-change, test authoring. Do not route those. Tell the user and ask.

## Gates

| ID | Command |
|---|---|
| 01-structure | `python .agent/bin/harness-samples.py gate 01` |
| 02-build | `dotnet build EJ2CoreSampleBrowser_NET8.csproj` |

Lint is absent from `package.json`. Do not invent a lint gate. NOT RUN is never PASS.

## Context Gate

```text
python .agent/bin/harness.py context start bugfix --task <T-id>
python .agent/bin/harness.py context pass <GATE> --task <T-id> --evidence "..."
python .agent/bin/harness.py context check --task <T-id>
```

Bugs are reproduced and verified manually.
