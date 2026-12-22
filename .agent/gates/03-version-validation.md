---
id: 03-version-validation
kind: gate
type: blocking
---
# Gate 03: Version Validation

## Purpose
Ensure version alignment.

## Checks
- All `@syncfusion/*` packages on one version.
- Repository version valid; no invalid version references; locked versions agree.

## Command
`python .agent/bin/harness.py gate 03`

## Result
PASS | FAIL | SKIP. Blocking: a FAIL stops execution.
