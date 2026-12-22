## PR, branch and commit standard

Applies from the start of every task. Not a Context Gate step.
`<ID>` is the ADO work item id, digits only. If unsure, ask. Never leave XXXXX.
The repo CI fails if any of these deviate.

- Bug: branch `EJ2-<ID>` | commit `"<ID>: <summary>"` | title `Bug(<ID>): <title>` | body = `.agent/pr-templates/bug.md` as-is
- Feature: branch `EJ2-<ID>` | commit `"<ID>: <summary>"` | title `Feature(<ID>): <title>` | body = `.agent/pr-templates/feature.md` as-is
- General: branch `docs/<name>` | commit `"docs: <summary>"` | title = short description

If the working branch is not `EJ2-<ID>` for a bug or feature, say the CI naming check will fail and ask whether to rename. Do not rename silently.


# ej2-pdfviewer-aspcore-samples — Agent Entry

Read this, then [`task-loop.md`](task-loop.md), then [`PROJECT-STATE.md`](PROJECT-STATE.md).

Product: ASP.NET Core PDF Viewer sample browser. Tier **L0**. No automated tests. Never claim "tests pass".

## Prime directives

1. Measure, do not assert. Proof is `python .agent/bin/harness.py`.
2. Never weaken a gate.
3. NOT RUN is never PASS.
4. One task in flight.
5. Minimal diff. Do not edit unrelated samples.
6. Bugs: manual repro, manual verify. No TDD.
7. Never read or commit `SyncfusionLicense.txt`. Never hardcode a license key.
8. New sample and feature requests are **out of scope**. Say so and ask the user. Do not route them.

## Route

| Ask | Workflow |
|---|---|
| Defect in an existing sample | `workflows/bugfix.md` |
| Package or NuGet update | `workflows/dependency-upgrade.md` |
| Blocked | `workflows/escalation.md` |
| Docs only | `workflows/docs-writer.md` |
| Review | `workflows/reviewer.md` / `workflows/code-reviewer.md` |
| Pull request | `workflows/create-pr.md` |
| End of session | `workflows/session-handoff.md` |
| New sample or feature | Do not route. Ask the user. |

## Commands of record

```text
python .agent/bin/harness.py doctor
python .agent/bin/harness.py validate
python .agent/bin/harness.py verify
python .agent/bin/harness.py gate run --lane inner
dotnet build EJ2CoreSampleBrowser_NET8.csproj
```

There is no lint script. Do not invent one.
