# Organize Pages — Spec & Debugging Map

> **Status:** `complete`
> **Last updated:** 2026-04-10
> **Analyzed files:** Views/PdfViewer/OrganizePages.cshtml

---

## 1. Purpose

This module demonstrates opening the Page Organizer UI automatically on the initial load and then closing it after the first documentLoad. It is responsible for controlling the `isPageOrganizerOpen` property in response to the viewer load lifecycle.

---

## 2. Key Flags & State

| Flag / State | Type | Set by | Cleared by | What it means |
|---|---|---|---|---|
| `isInitialLoading` | `boolean` | initialized to `true`, then mutated in `documentloaded(args)` | N/A | Controls whether the page organizer is opened on first load. |

---

## 3. How It Should Work (Requirements)

### Requirement: Open Page Organizer only on the first load

#### Scenario: First viewer load
- **GIVEN** The user navigates to the Organize Pages sample.
- **WHEN** The viewer fires `documentLoad="documentloaded"`.
- **THEN** The sample sets `pdfViewer.isPageOrganizerOpen = true` and marks `isInitialLoading = false`.

#### Scenario: Subsequent loads
- **GIVEN** The viewer has already loaded once.
- **WHEN** `documentloaded(args)` runs again.
- **THEN** The sample sets `pdfViewer.isPageOrganizerOpen = false`.

---

## 4. How It Actually Works (Data Flows)

### Flow 1: Toggle page organizer visibility

`ejs-pdfviewer documentLoad="documentloaded" → documentloaded(args) → pdfViewer.isPageOrganizerOpen = (isInitialLoading ? true : false)`

- **Entry point:** `documentloaded(args)`
- **EJ2 API call (verbatim):**
  - `pdfViewer.isPageOrganizerOpen = true/false`

---

## 5. Where to Start Debugging (Entry Points)

| Method | File | Start here when… | What it takes | What it does |
|---|---|---|---|---|
| `documentloaded(args)` | Views/PdfViewer/OrganizePages.cshtml | Organizer dialog opens at wrong times | viewer load event | Checks `isInitialLoading` and sets `pdfViewer.isPageOrganizerOpen`. |

---

## 6. Public Settings / API

| Property | Type | Default | What it controls |
|---|---|---|---|
| `pageOrganizerSettings.showImageZoomingSlider` | `boolean` | `true` | Page organizer slider configuration. |
| `documentLoad` | `string` | `"documentloaded"` | Client callback invoked after load. |

---

## 7. Testing Checklist

- [ ] **First load behavior** — Manual test:
  - Open the Organize Pages sample.
  - Verify page organizer opens automatically.

- [ ] **Reload behavior** — Manual test:
  - Trigger another load (e.g., re-navigate to the route).
  - Verify organizer does not auto-open.

---

## 8. Change History

| Date | Type | Sections Updated | Files Changed | What changed |
|---|---|---|---|---|
| 2026-04-10 | new-spec | §1-§7 | Views/PdfViewer/OrganizePages.cshtml | Initial spec for page organizer open/close on load. |

---

## 9. Technical Details

### Main files:
- Views/PdfViewer/OrganizePages.cshtml

### Depends on:
- EJ2 PDF Viewer `isPageOrganizerOpen` property.

### Known issues:
- If the callback is not wired to `documentLoad`, the page organizer won’t toggle.
