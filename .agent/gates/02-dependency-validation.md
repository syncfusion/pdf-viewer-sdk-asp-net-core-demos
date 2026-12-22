---
id: 02-dependency-validation
kind: gate
type: blocking
---
# Gate 02: Dependency Validation

## Purpose
Validate project dependencies.

## Checks
- package.json integrity and dependency specs.
- Lock file exists and matches package.json.
- Missing package detection (SKIP if node_modules absent).

## Command
`python .agent/bin/harness.py gate 02`

## Result
PASS | FAIL | SKIP. Blocking: a FAIL stops execution.
