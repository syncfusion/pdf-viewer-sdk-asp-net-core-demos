# Hand Written Signature — Spec & Debugging Map

> **Status:** `complete`
> **Last updated:** 2026-04-10
> **Analyzed files:** Views/PdfViewer/HandWrittenSignature.cshtml, Controllers/PdfViewer/HandWrittenSignatureController.cs

---

## 1. Purpose

This module renders the Handwritten Signature sample. It configures the EJ2 PDF Viewer to enable handwritten signature mode by calling `pdfViewer.annotation.setAnnotationMode('HandWrittenSignature')` after the PDF is loaded.

It is NOT responsible for server-side signing; any validation or digital certificate operations are handled by other signature samples/endpoints.

---

## 2. Key Flags & State

| Flag / State | Type | Set by | Cleared by | What it means |
|---|---|---|---|---|
| `isInitialLoading` | `boolean` | script init / `documentloaded(args)` | set to `false` after first run | Ensures annotation mode is set only once for the initial document load. |
| `pdfViewer` | `object` | `documentloaded(args)` | `N/A` | Cached EJ2 PDF Viewer instance from `document.getElementById('pdfviewer').ej2_instances[0]`. |

---

## 3. How It Should Work (Requirements)

### Requirement: Set handwritten signature annotation mode once

After the PDF loads, the viewer should switch to HandWrittenSignature mode so the user can draw signatures.

#### Scenario: Initial document load sets annotation mode
- **GIVEN** The PDF viewer has finished loading.
- **WHEN** `documentloaded(args)` is fired and `isInitialLoading === true`.
- **THEN** it calls `pdfViewer.annotation.setAnnotationMode('HandWrittenSignature')` and sets `isInitialLoading = false`.

---

## 4. How It Actually Works (Data Flows)

### Flow 1: documentLoad → set annotation mode to HandWrittenSignature

`documentloaded(args) → (if isInitialLoading) pdfViewer.annotation.setAnnotationMode('HandWrittenSignature') → isInitialLoading = false`

- **Entry point:** `documentloaded(args)` wired from `<ejs-pdfviewer ... documentLoad="documentloaded" ...>`
- **Important flags:** `isInitialLoading`

---

## 5. Where to Start Debugging (Entry Points)

| Method | File | Start here when… | What it takes | What it does |
|---|---|---|---|---|
| `documentloaded(args)` | Views/PdfViewer/HandWrittenSignature.cshtml | Handwritten signature mode is not active | `pdfviewer` instance exists | Sets `HandWrittenSignature` annotation mode once per page load. |

---

## 6. Public Settings / API

| Property | Type | Default | What it controls |
|---|---|---|---|
| `documentPath` | `string` | `https://cdn.syncfusion.com/content/pdf/handwritten-signature.pdf` | PDF loaded into the viewer. |
| `resourceUrl` | `string` | `https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib` | EJ2 PDF Viewer library asset base URL. |
| `documentLoad` | `string` | `'documentloaded'` | Client entry point that sets annotation mode. |

---

## 7. Testing Checklist

- [ ] **Initial signature mode set** — Manual test: load the sample and verify the viewer is in handwritten signature mode after the PDF appears.
- [ ] **No repeated mode switching** — Manual test: reload/trigger document load multiple times (if possible) and verify mode is set only once (`isInitialLoading` guard).

---

## 8. Change History

| Date | Type | Sections Updated | Files Changed | What changed |
|---|---|---|---|---|
| 2026-04-10 | new-spec | §1-§7, §9 | Views/PdfViewer/HandWrittenSignature.cshtml | Initial spec for client-side handwritten signature mode enablement. |

---

## 9. Technical Details

### Main files:
- Views/PdfViewer/HandWrittenSignature.cshtml
- Controllers/PdfViewer/HandWrittenSignatureController.cs

### Depends on:
- EJ2 PDF Viewer `annotation.setAnnotationMode('HandWrittenSignature')`

### Known issues:
- If `documentloaded` fires multiple times, repeated mode switching is avoided by `isInitialLoading`.

### Environment notes:
- **Standalone mode:** Uses CDN `documentPath` and does not call server signing/validation endpoints.
