---
id: branch-and-pr
kind: policy
version: 2
appliesTo: [all]
severity: blocking
enforcedBy: [bugfix, create-pr]
---

# branch-and-pr — CI naming standard (blocking)

This policy applies from the start of every task. It is not a Context Gate step.
`<ID>` is the ADO work item id, digits only. If unsure, ask. Never leave XXXXX.
The repo CI fails if any of these deviate.

## Names

- Bug: branch `EJ2-<ID>` | commit `"<ID>: <summary>"` | title `Bug(<ID>): <title>` | body = `.agent/pr-templates/bug.md` as-is
- Feature: branch `EJ2-<ID>` | commit `"<ID>: <summary>"` | title `Feature(<ID>): <title>` | body = `.agent/pr-templates/feature.md` as-is
- General: branch `docs/<name>` | commit `"docs: <summary>"` | title = short description

## Rules

1. If `git branch --show-current` is not `EJ2-<ID>` for a bug or feature, tell the user the CI naming check will fail and ask whether to rename. Do not rename silently.
2. Never commit or push to `development`.
3. Do not create a PR without the user saying go.
4. PRs are created with the cloud agent's built-in Gitea integration. Do not use an external ops script. Do not read or print tokens.
5. Feature work is out of scope for this sample browser unless the user explicitly overrides. The naming row still exists so CI format is not improvised.
