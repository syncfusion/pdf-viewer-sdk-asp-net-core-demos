---
name: spec-create
description: Create a brand new Spec & Debugging Map. Use when no spec file exists yet for a module, or when one exists but is empty. Creates the spec file at `openspec/specs/<family>/<module>/spec.md` and registers it in INDEX.md.
---



# Spec Create — leaf-v3

Create a **new** leaf Spec & Debugging Map in **leaf-v3** shape only.

**Always load:** `.agent/skills/SHARED-RULES.md`  
**Body template:** `.agent/skills/spec-template/TEMPLATE.md`  
**Gold density:** `openspec/specs/forms/text-box/spec.md`  
**Parent spine (if missing family folder):** `.agent/skills/spec-template/PARENT-TEMPLATE.md`

## When to use

| Case | Action |
|---|---|
| Path missing or file empty / stub with no real § content | **Create** from TEMPLATE |
| Path already has legacy GWT / leaf-v2 / arrow-soup / dishonest complete | **Stop** → hand off to `spec-repair` (do not "create over" as update) |
| Healthy leaf-v3 needs a small delta | **Stop** → `spec-update` |

## Non-negotiables

- Output is **leaf-v3**: header `Spec format: leaf-v3`, Index §1–§9 only, **no leaf §10–§12**.
- §3 = **R#** Intent | When | Must end with — **not** GIVEN/WHEN/THEN encyclopedias.
- §4 = **F#** Goal/Start/End/Flags + hop tables (`caller`/`trigger` | `method` | `result`). `caller` ≡ `trigger`.
- §5 = Symptom | Open first | File | Flow | One-line | Skip unless.
- §7 = same R# Verify | Flow | Entry + Edges.
- No-Prediction: every method/flag/API from source search this session (or `[TODO]`).
- 2000-line read budget (SHARED-RULES).
- Status honesty: new specs are usually `partial` until gates pass with zero TODO.
- Do **not** touch RCA agents/skills unless user unfreezes them.

## Workflow

### 0. Target path
- Confirm `openspec/specs/<family>/<module>/spec.md`.
- If file exists with real content → refuse create; route to repair/update.

### 1. Scaffold
- Copy TEMPLATE.md structure into the path.
- Fill header: Status `partial` (or `empty` if nothing analyzed yet), date, analyzed files list (as you go), `Spec format: leaf-v3`, feature routing to parent spine.
- Keep Index §1–§9.

### 2. Analyze (SHARED-RULES)
- Search-first, read-focused, cache once.
- Cover flow families (create UI, API, edit, props, undo, load, save, zoom, cleanup) or mark N/A.
- Prefer designer vs viewer vs save split like text-box.

### 3. Write sections
| § | Fill |
|---|---|
| 1 | Owns / does not own / collaborators |
| 2 | Internal flags + DOM anchors |
| 3 | R1…Rn dense table |
| 4 | F1…Fn hop tables (≥1 flow, ≥2 method hops after trigger) |
| 5 | Symptom rows → F# |
| 6 | Thin host API (or N/A) |
| 7 | R# proof + Edges (≥3 items total) |
| 8 | `new-spec` row |
| 9 | Main files / Depends / Used by / Invariants / Issues / Env |

### 4. INDEX
- Add one link row for this module in `openspec/specs/INDEX.md` if missing.
- Do not bulk-edit other INDEX rows.

### 5. Parent spine
- If family has no parent `spec.md`, create/align with PARENT-TEMPLATE (seams + child list only). Do not dump leaf flows onto parent.

### 6. Finish bar (SHARED-RULES scorecard)
- leaf-v3 shape; RCA + feature gates; honest status.
- Report path, status, R#/F# counts, INDEX update, remaining TODOs.

## Refusal cases

- User asks to recreate an existing rich legacy leaf → `spec-repair`.
- User asks to create many leaves at once → one module per run.
- User asks to change RCA stack as part of create → refuse unless explicit.
