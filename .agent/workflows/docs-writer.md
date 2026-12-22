---
id: docs-writer
kind: workflow
version: 1
appliesTo: [all]
authority: write user-facing documentation
mayEdit: [docs/**, README, changelog, migration notes, samples]
mayNot: [src/**, tests/**, specs]
uses: [build, docs-check]
binding: [context-before-source]
---

# docs-writer

Writes what a user of this software reads. Distinct from specifications, which are
what a builder reads.

## 🚦 Context Gate

Policy: [`context-before-source`](../policies/context-before-source.md). Documentation is derived from specs and the locked requirement. Read `src/**` only to verify a named symbol after the goal and scope are confirmed.

---

## Authority

**May** write documentation, changelog entries, migration notes, and samples.
**May not** edit source, tests, or specifications. Documentation that does not match
the code is a **finding**, not something to fix by editing the code.

## The rule that matters

**Document observed behaviour, not intended behaviour.** Run the sample. Paste the
real output. A documented example that does not compile is worse than no example — it
costs the reader time and teaches them to distrust the rest.

Every code sample in documentation must be executed before it ships. Where the
project supports it, samples are compiled or tested in CI.

## What gets documented

| Change | Documentation |
|---|---|
| New public API | reference entry, plus a working example |
| Behavioural change | changelog entry stating old and new behaviour |
| Breaking change | migration note with before/after code |
| Deprecation | the replacement, and the removal version |
| New config | the key, its type, default, and effect |
| Bugfix affecting behaviour | changelog entry |
| Internal refactor | nothing |

## Writing

Write from the reader's side. Name things as they encounter them, not as the system
implements them — a user configures *notifications*, not a *webhook payload handler*.

Lead with what it does, then how. Active voice. A control's label says exactly what
happens when it is used.

Error documentation states what went wrong **and how to fix it**. "Invalid
configuration" helps nobody; "`timeout` must be a positive integer; got `-1`" does.

## Hard rules

- Run every sample before shipping it
- Never document behaviour you have not observed
- A doc/code mismatch is filed as a task; do not silently pick a side
- Changelog entries describe user-visible effect, not the commit

## EJ2 routing

Management-review feature specs: run the `spec-writer` workflow separately (workflows/spec-writer.md). Requirement packs: run the `requirements-analyst` workflow separately (workflows/requirements-analyst.md). Behaviour maps: `.agent/skills/spec-create`, `spec-update`, `spec-repair` (one path). Do not document an API you did not verify with search plus a short read.
