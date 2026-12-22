---
name: create-pr
description: Creates a pull request on Gitea for the EJ2 PDF Viewer ASP.NET Core Sample Browser using the host's built-in Gitea integration. Enforces the repo's branch / commit / PR-title / PR-template standard (CI fails otherwise), filling EJ2-<ID> from the task id, with explicit user confirmation at every step.
---
# Create PR Skill for EJ2 PDF Viewer

Creates a PR on Gitea for the **EJ2 PDF Viewer ASP.NET Core Sample Browser**. The PR is created with the **cloud agent's built-in Gitea integration** (its PR tool) — this skill does not use gitea-ops, `gitea.ps1`, `pwsh` or any token. The standard below is also stated at the top of `AGENTS.md`; it applies to every task that commits or opens a PR, and CI fails if it is not followed.

## Quick Reference

### 🚨 Critical Rules (Non‑Negotiable)

1. **Never assume** — Explicitly ask for missing details (task/ADO id, title, root cause, etc.). `<ID>` is the task id; if not certain, ask.
2. **Never modify templates** — Use `.agent/pr-templates/*.md` exactly as-is (CI validates structure)
3. **Always confirm** — Before `git add`, `git commit`, `git push`, or PR creation
4. **Never put tokens anywhere** — no tokens in chat, commands, files or commits; the host integration authenticates
5. **Follow the naming standard** — table below; branch `EJ2-<ID>`, commit `<ID>: …`, title `Bug(<ID>): …` / `Feature(<ID>): …`
6. **Target is always `development`** — Unless user specifies otherwise
7. **Validate before submit** — Ensure no template sections missing or corrupted, and branch / commit / title match the standard

### Naming Conventions (Branch | Commit | PR Title)

| Type | Branch | Commit | PR Title |
|------|--------|--------|----------|
| Bug | `EJ2-<ID>` | `<ID>: <summary>` | `Bug(<ID>): <title>` |
| Feature | `EJ2-<ID>` | `<ID>: <summary>` | `Feature(<ID>): <title>` |
| General | `docs/<short-name>` | `docs: <summary>` | `<description>` |

`<ID>` = the task id = the ADO work item id, digits only (e.g. branch `EJ2-1056926` → ID `1056926`, commit `1056926: Fix …`, title `Bug(1056926): Fix …`). Fill it from the task; never leave `XXXXX` in any branch, commit, title or body.

### Repository Paths & Gitea Info

| Area | Path | Value |
|------|------|-------|
| PR Templates | `.agent/pr-templates/bug.md`, `.agent/pr-templates/feature.md` | Bug / Feature templates |
| PR creation | — | Host's built-in Gitea integration (PR tool) |
| Target Branch | — | `development` |
| Gitea Repo | — | `ej2-pdfviewer-aspcore-samples` |
| Gitea Owner | — | `essential-studio` |
| Gitea Base URL | — | `https://gitea.syncfusion.com` |

## 4-Phase Workflow

| Phase | Action | Confirms |
|-------|--------|----------|
| **1: DETECT** | Check branch state, extract ID, verify changes exist | Ask for branch creation if on `dev` |
| **2: PREPARE** | Ask PR type, gather required details, fill template | Ask to confirm PR title & description |
| **3: PUBLISH** | Commit, push, create PR via Gitea | Confirm before each git op and PR creation |
| **4: SUMMARY** | Report result with PR URL or error details | — |

## Phase 1: 🔍 DETECT — Check Branch and PR Type

**Commands to run:**
```bash
git branch --show-current
git status --short
git diff development --stat
```

**Branch Detection & Actions:**
> **Branch rule:** the PR head branch must be `EJ2-<ID>` (docs: `docs/<short-name>`). See [`../../policies/branch-and-pr.md`](../../policies/branch-and-pr.md).

| Current branch | Action |
|---|---|
| `EJ2-<ID>` | Extract `<ID>`, say *"On branch EJ2-<ID> (ID: <ID>)"*, continue. |
| `development` | Never commit to it. Take `<ID>` from the task, ask: *"Create branch EJ2-<ID>?"* — create only on yes. |
| Any other name (e.g. a host-assigned working branch) | Say *"Branch name doesn't follow EJ2-<ID>."* Take `<ID>` from the task (ask if unsure) and ask: *"Create/rename to EJ2-<ID>?"* If the host pins the branch and it cannot be renamed, tell the user the CI naming check will fail; do not proceed silently. |

**Verify changes exist:**
```bash
git diff development --stat
```
- No changes → Stop: *"No changes to commit"*
- Changes exist → Proceed to Phase 2

**Notes:**
- Extract Bug/Feature ID from the branch: `EJ2-12345` → ID `12345`, or from the task
- Always ask for the ID if it is in neither (mandatory)
- Stop if user declines branch creation

---

## Phase 2: 📝 PREPARE — Gather PR Details and Fill Template

### Step 2.1: Determine PR Type

**Ask:** *"What type of PR is this? (Bug Fix / Feature / General/Documentation)"* — skip the question when the task type is already known (bugfix task → Bug Fix).
- If branch is `EJ2-<ID>` and the type is unknown → Ask: *"Bug fix or feature?"*
- If unclear → Repeat until answered

### Step 2.2: Gather Required Details

**For Bug Fix PRs (ask each, repeat if missing):**
1. Bug title, Bug ID, Root cause, Solution description
2. Affected sub-modules, Rendering mode (mandatory)
3. Browsers tested, Code Studio usage (mandatory)
4. Impact assessment, Breaking changes, Regression testing (state the *manual* checks run), Tests added (write "None — this repository has no automated test suite")

**For Feature PRs (ask each, repeat if missing):**
1. Feature description, Feature scope, Design/approach
2. Code Studio usage (mandatory)
3. Fill `.agent/pr-templates/feature.md`: description, requirement/spec link, scope and impact, Code Studio usage, gate results (01-07), manual verification, API changes, breaking changes

**For General/Docs PRs (ask each, repeat if missing):**
1. Description, Files changed, Additional notes

### Step 2.3: Fill Template (CRITICAL: No Modifications)

1. **Read template**: `.agent/pr-templates/bug.md` (bug) or `.agent/pr-templates/feature.md` (feature)
2. **Fill content only**: Insert gathered details into markdown sections
3. **Preserve structure**: Keep all headers, checkboxes, placeholders exactly as-is
4. **Mark checkboxes**: `[x]` for selected, `[ ]` for unselected

**Example:**
```markdown
### Bug description
User sees null crash when opening zero-page PDF.

### Root cause
Rendering module doesn't validate page count before array access.

### Solution description
Added validation check in rendering.ts before page access.
```

### Step 2.4: Generate PR Title & Confirm

**Generate based on type:**
- Bug: `Bug(${ID}): ${SHORT_TITLE}` (e.g., `Bug(12345): Fix null crash` — no space before the colon)
- Feature: `Feature(${ID}): ${SHORT_TITLE}` (e.g., `Feature(54321): Add OCR`)
- General: `${SHORT_DESCRIPTION}` (e.g., `Update README`)

**Ask:** *"Is this PR title correct? `${PR_TITLE}` (Yes/No/Edit)"*
- If **No/Edit** → Ask for correction → Update
- If **Yes** → Show filled template, ask: *"Does PR description look correct? (Yes/No/Edit)"*

---

## Phase 3: 🚀 PUBLISH — Commit, Push, and Create PR

| Step | Action | Confirm | Command/Status |
|------|--------|---------|---|
| 3.1 | Show PR description to user | Yes/No/Edit | If edit → allow corrections; if no → stop |
| 3.1a | **Pre-commit validation** (CRITICAL) | List files, check for new files & .js in src | See validation details below |
| 3.2 | Stage & commit | *"Ready to commit? `git add .` + `git commit -m '${MSG}'`?"* | `git add .` → `git commit -m "..."` |
| 3.3 | Push to remote | *"Ready to push? `git push origin ${BRANCH}`?"* | `git push origin ${BRANCH}` |
| 3.4 | Create PR on Gitea via the host integration | Confirm: *"Create PR?"* | Use the cloud agent's built-in PR tool: title, body, head = current branch, base = `development`. No scripts, no tokens. |

### Pre-Commit Validation (Step 3.1a) — CRITICAL for Legacy Code

**⚠️ Legacy Source Alert:** `pdfviewer/src/` is legacy code. New files are very rare.

**Commands to run:**
```bash
git diff development --name-status
git status --short
```

**Checks to perform (in order):**

1. **Check for new .js files in pdfviewer/src**
   ```bash
   git diff development --name-status | grep "A.*pdfviewer/src/.*\.js$"
   ```
   - If found → **STOP and warn**: *"❌ New .js files detected in legacy pdfviewer/src folder: [list files]. This is very rare. Confirm: Is this intentional? (Yes/No/Review)"*
     - If **Yes** → Continue to Step 3.2
     - If **No** or **Review** → Stop, let user review

2. **Check for any new files (status = A)**
   ```bash
   git status --short | grep "^A"
   ```
   - If found → **WARN and ask**: *"⚠️ New files detected: [list files]. New files are very rare in this legacy codebase. Confirm: Should these files be committed? (Yes/No/Review)"*
     - If **Yes** → Continue to Step 3.2
     - If **No** → Ask: *"Should I unstage these files? (Yes/No)"* → If yes, unstage with `git reset HEAD <file>`
     - If **Review** → Stop, let user review and run skill again

3. **If both checks pass** (or user confirmed) → Continue to Step 3.2


**On errors:** Report error + last success stage, ask if user wants to continue

---

## Phase 4: 📋 SUMMARY — Report Result

**Success:**
```
✅ PR Created: #${PR_NUM} | ${TITLE}
   URL: https://gitea.syncfusion.com/essential-studio/ej2-pdfviewer-aspcore-samples/pulls/${PR_NUM}
   Branch: ${BRANCH} → development | Type: ${TYPE}
```

**Partial (stopped early):**
```
⚠️ Partial Completion
   Committed: ✅/❌  |  Pushed: ✅/❌  |  PR Created: ✅/❌
   Notes: [reason for stop]
```

**Failure:**
```
❌ Error: ${ERROR_MSG}
   Last Success: ${STAGE}
   Next: Review error, fix, retry
```

---

## Validation & Error Handling

| Scenario | Check | Action |
|----------|-------|--------|
| No changes | `git diff development --stat` | Stop: *"No changes to commit"* |
| Invalid branch | Not `EJ2-<ID>` or `docs/*` | Offer to create/rename per Phase 1; warn that CI naming check fails otherwise |
| **New .js files in src** | `git diff development --name-status \| grep "A.*pdfviewer/src/.*\.js"` | ⚠️ STOP & warn: *"New .js files in legacy src are very rare"* → Confirm if intentional |
| **New files detected** | `git status --short \| grep "^A"` | ⚠️ WARN: *"New files are very rare in legacy code"* → Ask user to confirm before commit |
| Commit fails | `git commit` error | Report error, ask to continue/retry |
| Push fails | `git push` error | Report error (network/auth issue) |
| PR tool unavailable | host integration errors / not present | Report it; do not fall back to scripts or tokens; ask the user |
| Template corrupted | Sections missing/modified | Warn: *"Template structure compromised"* |
| Gitea API fails | API error response | Report error from API |

---

## Files & References

| File | Purpose |
|------|---------|
| `.agent/pr-templates/bug.md` | Bug PR template (do not modify) |
| `.agent/pr-templates/feature.md` | Feature PR template (do not modify) |
| `docs/PRODUCT.md` | EJ2 PDF Viewer capabilities |
| `docs/ARCHITECTURE.md` | Code structure & data flow |

---

## Usage

**✅ Use this skill for:**
- *"Create a PR for my changes"*
- *"Open a pull request"*
- *"Submit changes as a PR"*
- *"Push PR to Gitea"* (via the host's built-in integration)

**❌ Do NOT use for:**
- Implementing bug fixes (use implementation skills first)
- Modifying PR templates (CI validates structure)
- Creating PRs to non-`development` branches
- Pushing code without PR (PRs are mandatory)
- **Live preview / publish / tunnel** — this harness has no deploy/preview workflow; if the user wants to see the change, run `dotnet run --project EJ2CoreSampleBrowser_NET8.csproj` and describe the sample route; do not share sandbox URLs.

## Harness override (wins on conflict)

This file is the `.agent` copy. Origin: `.agent/skills/create-pr/SKILL.md`.

-
- Product proof is `dotnet build EJ2CoreSampleBrowser_NET8.csproj` and `python .agent/bin/harness.py gate run --lane inner` (gates 01-structure, 02-build). `NOT RUN` is not `PASS`.
- Not of record: gulp, karma, npm test — this repo has no test suite.
- `task.py done` needs gate evidence under `.agent/evidence/`. A user saying the log looks fine is not proof.
- Never put tokens in chat, commands, files or commits.
- Spec skills live under `.agent/skills/` (`spec-repair`, `spec-update`, `spec-create`, `spec-template`, `openspec-*`, `SHARED-RULES.md`).

