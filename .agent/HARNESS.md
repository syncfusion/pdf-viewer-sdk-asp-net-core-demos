# HARNESS — ej2-pdfviewer-aspcore-samples (aspnetcore Sample Browser)

## 1. Overview
Gated execution harness for the Sample Browser. All agent assets live in `.agent/`. Runner: `python .agent/bin/harness.py`; config: `.agent/harness.config.json`.

```
Request -> Workflow Selection -> Agent Execution -> Code Changes -> Validation Gates -> Result Summary
```

## 2. Supported Workflows
| Request | Workflow | Agent |
|---|---|---|
| New sample | `workflows/new-sample-workflow.md` | `agents/sample-creator.md` |
| Defect in a sample | `workflows/bug-fix-workflow.md` | `agents/bug-fix-agent.md` |
| README / descriptions / links | `workflows/documentation-workflow.md` | `agents/documentation-agent.md` |
| Package updates | `workflows/dependency-maintenance-workflow.md` | `agents/dependency-agent.md` |

Prompts: `prompts/*.md`. Templates: `templates/*.md`.

## 3. Agent Inventory
sample-creator, bug-fix-agent, documentation-agent, dependency-agent (see `agents/`).

## 4. Gate Sequence
| Gate | Command | Type |
|---|---|---|
| 01 Structure Validation | `python .agent/bin/harness.py gate 01` | Blocking |
| 02 Dependency Validation | `... gate 02` | Blocking |
| 03 Version Validation | `... gate 03` | Blocking |
| 04 Compilation Validation | `... gate 04` | Blocking |
| 05 Build Validation | `... gate 05` | Blocking |

All gates: `python .agent/bin/harness.py gate all`.

## 5. Validation Rules
- Each gate returns exactly PASS, FAIL or SKIP.
- A blocking FAIL stops execution; fix the cause, never weaken the gate or config.
- SKIP is only for non-applicable or not-runnable gates (e.g. `node_modules` absent) and must state why. SKIP is never reported as PASS.
- Gate definitions: `gates/*.md`.

## 6. Execution Guidelines
1. Identify workflow. 2. Load the agent. 3. Analyse the repository (conventions, nearest existing sample, registry files). 4. Apply minimal, isolated changes. 5. Run gates. 6. Fill `templates/implementation-summary.md`. 7. Hand over artifacts.

## 7. Deliverable Expectations
Every run ends with:
```
Workflow:
Agent:
Files Modified:
Files Added:
Build Status:
Gate Results:
Overall Result:
```
and the gate report:
```
01 Structure Validation      PASS
02 Dependency Validation     PASS
03 Version Validation        PASS
04 Compilation Validation    PASS
05 Build Validation          PASS
```

## 8. Repository Constraints
- ASP.NET Core MVC + Razor sample browser (net8.0 / net10.0 / net11.0). Samples are convention-routed (`{controller}/{action}`), not listed in a menu JSON. `samples` is null: gate 01 checks required paths only.
- Sample UI: `Views/PdfViewer/*.cshtml`. Paired controllers: `Controllers/PdfViewer/*Controller.cs`. Theme is the URL hash (e.g. `#/tailwind3`). Canonical demo: `/pdfviewer/default#/tailwind3`.
- npm is dev tooling only. No lock file (`package-lock.json` is gitignored). App dependencies are NuGet (`Syncfusion.*` floating `100.2.*`). Do not edit sample source, `package.json`, or lock files unless a task says to.
- Build command for gates: `dotnet build EJ2CoreSampleBrowser_NET8.csproj`. No install, lint, or typecheck script — those gates SKIP.
- Do not commit `bin/`, `obj/`, `node_modules/`, `deploy/`, or generated lock files. Never read, copy, or commit `SyncfusionLicense.txt`.
- Do not modify unrelated samples; no unnecessary dependencies; no unrelated refactoring.
- Reuse existing components; preserve navigation consistency.
- No hardcoded Syncfusion license keys; do not suppress license banners.
- No test authoring, coverage, browser automation or deployment gates exist in this harness.
