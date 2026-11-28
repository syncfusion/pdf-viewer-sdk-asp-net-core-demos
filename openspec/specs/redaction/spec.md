# Redaction — Spec & Debugging Map

> **Status:** `complete`
> **Last updated:** 2026-04-10
> **Analyzed files:** Views/PdfViewer/Redaction.cshtml

---

## 1. Purpose

This module demonstrates enabling the PDF Viewer redaction toolbar after the document is loaded. It is responsible for:
- Instantiating `ejs-pdfviewer` with a toolbar that includes redaction edit tools.
- Calling the viewer API to show the redaction toolbar in `documentLoad`.

---

## 2. Key Flags & State

| Flag / State | Type | Set by | Cleared by | What it means |
|---|---|---|---|---|
| `documentLoad()` | `function` | `documentLoad="documentLoad"` | N/A | Runs once per viewer document load to show the redaction toolbar. |
| `viewer` | `object` | `documentLoad()` | N/A | Cached viewer instance. |

---

## 3. How It Should Work (Requirements)

### Requirement: Show the redaction toolbar on document load

#### Scenario: PDF loads
- **GIVEN** The Redaction sample page is opened.
- **WHEN** `documentLoad()` runs after the viewer loads the PDF.
- **THEN** the sample calls `viewer.toolbar.showRedactionToolbar(true)` so the UI supports redaction.

---

## 4. How It Actually Works (Data Flows)

### Flow 1: Reveal redaction UI

`ejs-pdfviewer documentLoad="documentLoad" → documentLoad() → viewer.toolbar.showRedactionToolbar(true)`

- **Entry point:** `documentLoad()` in Views/PdfViewer/Redaction.cshtml
- **EJ2 API call (verbatim):**
  - `viewer.toolbar.showRedactionToolbar(true)`

---

## 5. Where to Start Debugging (Entry Points)

| Method | File | Start here when… | What it takes | What it does |
|---|---|---|---|---|
| `documentLoad()` | Views/PdfViewer/Redaction.cshtml | Redaction toolbar is missing or hidden | viewer instance | Enables the redaction toolbar. |

---

## 6. Public Settings / API

| Property | Type | Default | What it controls |
|---|---|---|---|
| `documentPath` | `string` | `https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf` | PDF document loaded by viewer. |
| `documentLoad` | `string` | `"documentLoad"` | Callback invoked after load. |

---

## 7. Testing Checklist

- [ ] **Redaction toolbar visibility** — Manual test:
  - Open the Redaction sample.
  - Confirm redaction tools appear and the redaction UI can be used.

---

## 8. Change History

| Date | Type | Sections Updated | Files Changed | What changed |
|---|---|---|---|---|
| 2026-04-10 | new-spec | §1-§7 | Views/PdfViewer/Redaction.cshtml | Initial spec for redaction toolbar enablement. |

---

## 9. Technical Details

### Main files:
- Views/PdfViewer/Redaction.cshtml

### Depends on:
- EJ2 PDF Viewer `toolbar.showRedactionToolbar(true)`.

### Known issues:
- If `documentLoad` callback is not triggered, the toolbar won’t be shown.
