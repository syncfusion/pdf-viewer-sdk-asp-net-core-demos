---
id: definition-of-done
kind: checklist
version: 1
appliesTo: [all]
usedBy: [bugfix, dependency-upgrade, escalation, docs-writer, reviewer, code-reviewer, create-pr, session-handoff]
---

# Definition of Done — @syncfusion/ej2-pdfviewer

Walk **every** line before `python .agent/bin/task.py done <id>`.  
Any unchecked box → not done. NOT RUN ≠ PASS.

---

## A. Scope & fidelity

- [ ] Change matches the task requirement only ([`requirement-fidelity.md`](../policies/requirement-fidelity.md))
- [ ] No drive-by refactors or format sweeps ([`change-scope.md`](../policies/change-scope.md))
- [ ] Public API unchanged unless task was `api-change` and approved path followed
- [ ] Openspec domain updated if behaviour contract changed (when process requires)

---

## B. Tests

- [ ] **NOT RUN** — this repo has no test suite. Do not write Jasmine specs and do not claim tests pass.
- [ ] Manual repro on the sample browser recorded in the task log

---

## C. Inner gates (L0)

Run: `python .agent/bin/harness.py gate run --lane inner`  
Evidence: `.agent/evidence/`  
Of-record: structure ← `python .agent/bin/harness-samples.py gate 01`; build ← **`dotnet build EJ2CoreSampleBrowser_NET8.csproj`**. Lint, tests, and coverage are NOT RUN.

| Gate id | PASS? | Notes |
|---|---|---|
| 01-structure | | `python .agent/bin/harness-samples.py gate 01` |
| 02-build | | `dotnet build EJ2CoreSampleBrowser_NET8.csproj` |

- [ ] Every applicable gate **PASS** with evidence, **or** task remains open with **NOT RUN**/FAIL recorded (no fake done)
- [ ] No threshold edits to force green ([`gate-integrity.md`](../policies/gate-integrity.md))

---

## D. Product hygiene

- [ ] Minimal diff; new code only for incidental structure
- [ ] Mode-specific notes (Standalone WASM / Server serviceUrl) if relevant
- [ ] No secrets in logs, evidence, or source

---

## E. Close

- [ ] `task.py done` accepted by harness (evidence rules)
- [ ] Follow-ups EMIT as new tasks
- [ ] PROJECT-STATE gate table updated if this run changed measured truth
