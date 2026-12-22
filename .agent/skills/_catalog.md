---
id: _catalog
kind: skill-catalog
version: 1
---

# Installed Skills Catalog

Reusable skills under `.agent/skills/` (harness copy; wins on conflict with `.codestudio/skills/`).

| Skill | Purpose | Used by |
|---|---|---|
| `SHARED-RULES.md` | Cross-cutting rules shared by all skills (spec discipline, evidence, communication) | All |
| `bug-isolation` | Confirmed Bug Report (BugRecord + Isolation Findings) before RCA | bug-fix workflow |
| `root-cause-analysis` | Root cause analysis and lock-patch plans for sample defects (controllers, views, `wwwroot/PdfViewer/`; verification via gates `01-structure` / `02-build` + manual checklist) | bug-fix workflow |
| `spec-create` | Create a new spec & debugging map for a sample at `openspec/specs/<sample>/spec.md` | new-sample, documentation workflows |
| `spec-repair` | Repair one non-conformant spec leaf | bug-fix, spec lifecycle |
| `spec-update` | Update a spec after code changes | all workflows |
| `spec-template` | leaf-v3 + parent spec templates for `openspec/specs/**` | spec lifecycle |
| `openspec-explore` | Explore/clarify before a change | all workflows |
| `create-pr` | Ship changes via PR using the host's built-in Gitea integration; enforces branch `EJ2-<ID>`, commit `<ID>: …`, title `Bug(<ID>)/Feature(<ID>): …` and the `.agent/pr-templates/` body (CI fails otherwise) | all workflows |
| `azure-devops-ops` | Azure DevOps issue/PR CRUD via `scripts/ado.ps1` | kept for teams using ADO; drop if unused |
| `gitea-ops` | Gitea CRUD via `scripts/gitea.ps1` when the host PR tool is not enough | optional; create-pr prefers the host Gitea integration |
| `openspec-propose` | Propose a change (design, specs, tasks) without implementing | feature workflow, when the user asks |
| `openspec-apply-change` | Implement tasks from an OpenSpec change | feature workflow, when the user asks |
| `openspec-archive-change` | Archive a completed OpenSpec change | after implementation |

Not installed (no test suite, no deploy pipeline): test-case-writer, test-case-validator, test-engineer, coverage/mutation gates, deploy/live-preview skills. Feature work stays out of scope unless the user explicitly asks. Never claim tests pass.
