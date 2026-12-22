# <Module Name> - Spec & Debugging Map

> **Status:** `empty` | `partial` | `complete`
> **Last updated:** YYYY-MM-DD
> **Analyzed files:** `src/path/file.ts`, `src/path/file2.ts`
> **Spec format:** `leaf-v3`
> **Feature routing:** parent spine `openspec/specs/<family>/spec.md` (product routing only; this leaf is `<module>`-only)

### Index

| § | Section | Contents |
|---|---|---|
| 1 | Purpose | Ownership boundary and collaborators |
| 2 | Runtime State (Flags) | Flags, sessions, DOM id anchors |
| 3 | How It Should Work | Requirements `R1`–`Rn` (Intent / When / Must end with) |
| 4 | How It Actually Works | Data flows `F1`–`Fn` (hops) |
| 5 | Where to Start Debugging | Symptom → entry → flow |
| 6 | Public API | Host-facing surface |
| 7 | Testing Checklist | Proof for `R1`–`Rn` + edges |
| 8 | Change History | Spec revisions |
| 9 | Files, Dependencies & Invariants | Files, deps, invariants, env |

<!--
leaf-v3 = runtime/debug map for ONE leaf module.
- Feature seams + build routing live on the **parent/module spine** (PARENT-TEMPLATE), not here.
- Every method/flag/API name must be found in source (search → read) before writing. Never invent symbols.
- Keep content lean: no essays, no duplicated tables, no copy-pasted code, no GIVEN/WHEN/THEN blocks.
- RCA hard-requires: §4 Data Flows, §5 Entry Points, §7 Testing Checklist (stable numbers).
- Gold shape reference: `openspec/specs/forms/text-box/spec.md`
-->

---

## 1. Purpose

<!--
3–5 sentences max:
- What this leaf owns (one product noun)
- What it deliberately does NOT own
- Closest collaborators (modules/files), not a full dependency graph
-->

Owns **…** only: …

Does **not** own …

Closest collaborators: …

---

## 2. Runtime State (Flags)

<!--
INTERNAL runtime flags/maps/collections that change control flow.
Do NOT list public @Property / public API here — those belong in §6 only.
"Set by" / "Cleared by" = real method names from source (or N/A).
Optional final row block: DOM id conventions (debug anchors).
-->

| Flag / State | Type | Owner file | Set by | Cleared by | What it means |
|---|---|---|---|---|---|
| `flagName` | `boolean` | `src/.../file.ts` | `methodA()` | `methodB()` | Behavior it gates |

**DOM id conventions (debug anchors):** … Confirm in DOM when chasing missing-element bugs.

`N/A` if this leaf has no meaningful internal flags (say why in one line).

---

## 3. How It Should Work (Requirements)

<!--
Formal expected behavior as dense R# rows — NOT GIVEN/WHEN/THEN scenario essays.
Shared IDs R1–Rn used again in §7.
Intent = user-visible outcome; When = trigger; Must end with = observable done state.
Split designer vs viewer vs save when paths diverge.
Call out undo scope (e.g. Addition vs value) in a short note under the table when needed.
-->

Shared IDs `R1`–`Rn`.

| ID | Intent | When | Must end with |
|---|---|---|---|
| **R1** | … | … | … |
| **R2** | … | … | … |

> Optional note: e.g. **R7** covers field addition only; value undo is a separate path (see §7 edges).

---

## 4. How It Actually Works (Data Flows)

<!--
UNIFORM FORMAT (required). One F# block per user goal. Do not use freeform arrow soup as the primary record.

Each flow:
- **Goal / Start / End / Flags** blurb (short)
- Hop table Kind | Name | File | Summary

Kind column (only these values):
  trigger  — user action, public API call, or system event that starts the path
  action   — non-code step (UI gesture description) when no single method applies
  method   — real callable found in source; Name = `Class.method` or `method`; File = defining/primary file
  result   — observable end state (DOM, event, persisted data)

Note: gold leaves (text-box) often use Kind=`caller` for the start hop — treat `caller` as an alias of `trigger`.

Rules:
- Every `method` row: symbol verified by search in repo this session (or already validated in this spec and unchanged).
- If a hop is not a method: Kind=`action`/`caller`/`trigger` or `result`, File=`-`.
- Split designer vs viewer vs save into separate flows when paths diverge.
- ≥1 real flow with ≥2 hops after the trigger (RCA gate).
- Prefer 4–10 hops; collapse pure glue; mark unverified hops `[TODO]`.
-->

### F1 - <short user goal>

- **Goal:** …
- **Start:** …
- **End:** …
- **Flags:** …

| # | Kind | Name | File | Summary |
|---|---|---|---|---|
| 0 | caller | <User does X / `api()` called> | - | Starts path |
| 1 | method | `Type.methodName` | `src/.../file.ts` | One-line what this hop does |
| 2 | method | `Type.otherMethod` | `src/.../other.ts` | … |
| 3 | result | <Field visible / event raised / JSON key set> | - | Done |

---

## 5. Where to Start Debugging (Entry Points)

<!--
Symptom → Open first → File → Flow → One-line → Skip unless
RCA hard-requirement: ≥1 data row. Methods must exist in source.
One row per distinct failure mode; map to F#.
-->

Open **one** entry for the symptom, then follow its **Flow**.

| Symptom | Open first | File | Flow | One-line | Skip unless |
|---|---|---|---|---|---|
| … | `methodName` | `src/path/file.ts` | F1 | … | … |

---

## 6. Public API

<!--
Host-facing contract only: @Property, public methods, public events used by integrators.
Do NOT repeat §2 internal flags. If a symbol is public, list it here only.
Keep thin — settings + create/update + events. Internal paint/save helpers belong in §4/§5.
-->

| Property / Method / Event | Type | Default / notes | What it controls |
|---|---|---|---|
| `settingName` | `string` | `'value'` | Description |

Internal helpers (`render…`, `save…`, etc.) are not host public API — see §4 and §5.

`N/A` if this leaf exposes no dedicated public surface (behavior only via parent/host).

---

## 7. Testing Checklist

<!--
Same R# IDs as §3. Table: ID | Verify | Flow | Entry
Plus **Edges** checklist for non-R# cases (duplicate paint, value-vs-addition undo, mode splits).
RCA hard-requirement: ≥3 checklist items (R# rows and/or edges).
-->

Same **R#** IDs as §3. Verify steps link **Flow** and **Entry**.

| ID | Verify | Flow | Entry |
|---|---|---|---|
| **R1** | … | F1 | `method` |
| **R2** | … | F2 | `method` |

**Edges** (extra checks; not separate R# rows):

- [ ] **…:** …
- [ ] **…:** …

---

## 8. Change History

| Date | Type | Sections Updated | Files Changed | What changed |
|---|---|---|---|---|
| YYYY-MM-DD | new-spec | §1–§9 | `file.ts` | Brief description |

<!--
Types: new-spec | bug-fix | enhancement | new-feature | refactor | api-change |
test-added | import-change | spec-repair | structure-migrate | format-migrate | completion-enrichment
Most recent first preferred.
-->

---

## 9. Files, Dependencies & Invariants

### Main files
- `src/path/file.ts` — role (one line)

### Depends on
- `<other module>` — why (events, shared state, render pipeline)

### Used by
- `<consumer or host>` — how (optional if obvious from parent)

### Invariants
- **…** — must-hold rule (reference R#/F# when useful)

### Known issues / watchouts
- At most a few bullets; or `None noted`.

### Environment notes
- Standalone vs Server-side differences (or `N/A - none`)
- Mode setup lives with parent / product docs when leaf is field-path only

---

<!--
END OF LEAF (leaf-v3).

Do NOT add leaf sections for:
- Extension Points & Seams  → parent spine §10 (Family Seams)
- Feature Build Guide       → parent spine §12 (Feature Routing Guide)
- Long GIVEN/WHEN/THEN encyclopedias → compress into R# Intent/When/Must end with

Feature work: open parent spine, then this leaf §1/§4/§5/§6/§9.
Gold reference for polish density: openspec/specs/forms/text-box/spec.md
-->
