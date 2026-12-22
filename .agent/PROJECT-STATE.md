# Project State — ej2-pdfviewer-aspcore-samples

Measured truth only. If this file and a tool disagree, this file is wrong.

**Last updated:** 2026-04-08 — harness adoption, tier L0, gates not yet run.
**Current phase:** harness-adoption. Inner gate run is outstanding (Task 7).

## Repository facts

| | |
|---|---|
| Product | EJ2 PDF Viewer ASP.NET Core sample browser |
| Framework | ASP.NET Core MVC + Razor (net8.0 / net10.0 / net11.0) |
| Samples | `Views/PdfViewer/*.cshtml` + `Controllers/PdfViewer/*Controller.cs` |
| Routing | Convention `{controller}/{action}`; no sample-list JSON (`samples: null`) |
| Tests | **None.** No test, coverage, or mutation gate. Never claim "tests pass". |
| Lint | **Absent** from `package.json`. Not invented. |
| Typecheck | **Absent** (no `tsconfig.json`). |
| Build of record | `dotnet build EJ2CoreSampleBrowser_NET8.csproj` |
| npm | Dev tooling only. No lock file (`package-lock.json` gitignored). |
| Harness | Tier **L0** · profile aspnetcore-samples · contract **v1.0** |
| Of-record CLI | `python .agent/bin/harness.py` / `python .agent/bin/task.py` |

## Gate status

| Gate | Status | Evidence |
|---|---|---|
| 01-structure | NOT RUN | — |
| 02-build | NOT RUN | — |

NOT RUN is never PASS.
