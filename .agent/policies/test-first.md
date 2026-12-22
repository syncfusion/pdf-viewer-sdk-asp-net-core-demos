---
id: test-first
kind: policy
version: 1
appliesTo: [all]
severity: blocking
enforcedBy: [feature, bugfix, test-case-writer, test-engineer]
---

# Policy: Test-First

Protects every behaviour claim with a test before production code for that claim.
Prime directive in [`.agent/AGENTS.md`](../AGENTS.md).

---

## 1. Order (non-negotiable)

1. **Derive** expected behaviour from requirement + openspec domain (not from production code).
2. **Write** the failing Jasmine case under `spec/` (or extend the correct existing file).
3. **Run** it; observe FAIL for the right reason (or record **NOT RUN** if toolchain missing).
4. **Implement** the smallest production change.
5. **Re-run** until green; then full inner lane.

Skipping 1–3 is a process defect, not a style choice.

---

## 2. Where tests live

| Area | Location |
|---|---|
| Unit / component | `spec/pdfviewer/**`, `spec/common.spec.ts` |
| Focus while developing | `fit` / `fdescribe` **only** during active work |
| Before done / merge | must be `it` / `describe` ([`workflows/test-case-validator.md`](../workflows/test-case-validator.md)) |

Do not invent a parallel test tree. Prefer existing describe blocks for the module under change.

---

## 3. Good cases

- Action / API → observable Viewer state, DOM under component root, or public method return as specified.
- AAA structure; one behaviour per `it` when practical.
- Avoid timeouts flakiness; prefer deterministic spies over real network when testing pure client logic.
- Standalone vs Server: mock the mode under test explicitly when behaviour differs.

---

## 4. Bad cases

- Asserting implementation private fields with no public contract.
- Snapshot-only without behavioural meaning.
- Tests that pass with empty stubs that do not encode the requirement.
- Leaving focused tests in the tree after the task.

---

## 5. Bugs

1. Capture reproduction (user steps + expected vs actual).
2. Encode as failing test first ([`workflows/test-case-writer.md`](../workflows/test-case-writer.md)).
3. Fix with AutoBugFix / manual minimal patch.
4. Validator un-focuses and runs full suite.

---

## 6. Features

Acceptance tests from the requirement doc / openspec scenario before feature production code ([`workflows/feature.md`](../workflows/feature.md)).

---

## 7. Toolchain honesty

If `node_modules` is absent, write the test file anyway when the task requires it, record **NOT RUN** for execution, and do not claim the behaviour is verified until gates run.
