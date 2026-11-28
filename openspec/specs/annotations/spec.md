# Annotations — Spec & Debugging Map

> **Status:** `complete`
> **Last updated:** 2026-04-10
> **Analyzed files:** Controllers/PdfViewer/AnnotationsController.cs, Views/PdfViewer/Annotations.cshtml

---

## 1. Purpose

This module demonstrates how the EJ2 PDF Viewer sample browser adds pre-defined PDF annotations on initial document load. It is responsible for populating many annotation types (markup, measurements, free text, stamps, and signature-related annotations) into the viewer. It is not responsible for server-side annotation persistence; it relies on client-side calls to the viewer’s `annotation` module.

---

## 2. Key Flags & State

| Flag / State | Type | Set by | Cleared by | What it means |
|---|---|---|---|---|
| `arg.documentName === 'annotations-v2.pdf'` | `boolean` | `documentLoaded(arg)` | `N/A` | Guards which PDF initialization logic runs. |
| `pdfViewer` (viewer instance) | `object` | `documentLoaded(arg)` | `N/A` | Cached EJ2 instance obtained from `document.getElementById('pdfviewer').ej2_instances[0]`. |
| `isLock` (for specific annotation calls) | `boolean` | `pdfViewer.annotation.addAnnotation(..., { isLock: ... })` | `N/A` | Controls whether the created annotation is locked/unlocked. |
| `canSave` (for signature-related annotation calls) | `boolean` | `pdfViewer.annotation.addAnnotation("HandWrittenSignature", { canSave: ... })` | `N/A` | Controls whether the handwritten signature annotation can save. |

---

## 3. How It Should Work (Requirements)

### Requirement: Load the annotations-v2 document and inject all sample annotations

When the PDF viewer finishes loading `annotations-v2.pdf`, the page should display a set of sample annotations created entirely on the client.

#### Scenario: Document load event fires for the expected file
- **GIVEN** The PDF viewer is configured with `documentLoad="documentLoaded"`.
- **WHEN** The viewer calls `documentLoaded(arg)` and `arg.documentName === 'annotations-v2.pdf'`.
- **THEN** The page obtains the viewer instance and calls `pdfViewer.annotation.addAnnotation(...)` for each supported sample annotation type.

---

## 4. How It Actually Works (Data Flows)

### Flow 1: Inject all annotation types on initial PDF load

`PDF Viewer triggers documentLoad → documentLoaded(arg) (Views/PdfViewer/Annotations.cshtml) → pdfViewer.annotation.addAnnotation(...) (Views/PdfViewer/Annotations.cshtml) → viewer renders annotations on the page`

- **Entry point:** `documentLoaded(arg)` wired from `<ejs-pdfviewer ... documentLoad="documentLoaded" ...>` in Views/PdfViewer/Annotations.cshtml
- **Important flags:** `arg.documentName` check
- **EJ2 API calls (verbatim):**
  - `pdfViewer.annotation.addAnnotation("Highlight", { ... pageNumber: 1 ... })`
  - `pdfViewer.annotation.addAnnotation("Underline", { ... pageNumber: 1 ... })`
  - `pdfViewer.annotation.addAnnotation("Strikethrough", { ... pageNumber: 1 ... })`
  - `pdfViewer.annotation.addAnnotation("Squiggly", { ... pageNumber: 1 ... })`
  - `pdfViewer.annotation.addAnnotation("Line", { ... pageNumber: 2 ... })`
  - `pdfViewer.annotation.addAnnotation("Arrow", { ... pageNumber: 2 ... })`
  - `pdfViewer.annotation.addAnnotation("Rectangle", { ... pageNumber: 2 ... })`
  - `pdfViewer.annotation.addAnnotation("Circle", { ... pageNumber: 2 ... })`
  - `pdfViewer.annotation.addAnnotation("Polygon", { ... pageNumber: 2 ... })`
  - `pdfViewer.annotation.addAnnotation("Distance", { ... pageNumber: 3 ... })`
  - `pdfViewer.annotation.addAnnotation("Perimeter", { ... pageNumber: 3 ... })`
  - `pdfViewer.annotation.addAnnotation("Area", { ... pageNumber: 3 ... })`
  - `pdfViewer.annotation.addAnnotation("Radius", { ... pageNumber: 3 ... })`
  - `pdfViewer.annotation.addAnnotation("Volume", { ... pageNumber: 3 ... })`
  - `pdfViewer.annotation.addAnnotation("FreeText", { ... pageNumber: 4 ... })`
  - `pdfViewer.annotation.addAnnotation("Stamp", { ... pageNumber: 4 ... }, "Approved")`
  - `pdfViewer.annotation.addAnnotation("Stamp", { ... pageNumber: 4 ... }, null, "SignHere")`
  - `pdfViewer.annotation.addAnnotation("Stamp", { ... pageNumber: 4 ... }, null, "Confidential")`
  - `pdfViewer.annotation.addAnnotation("Stamp", { ... customStamps: [...] })`
  - `pdfViewer.annotation.addAnnotation("HandWrittenSignature", { ... signatureItem: ['Signature'], ... })` (3 variants)
  - `pdfViewer.annotation.addAnnotation("Initial", { ... signatureItem: ['Initial'], ... })` (3 variants)
  - `pdfViewer.annotation.addAnnotation("Ink", { ... })`
  - `pdfViewer.annotation.addAnnotation("StickyNotes", { ... })`

- **Special notes:** Signature-related sample annotations use options such as `signatureDialogSettings`, `canSave`, `path`, `signatureItem`, and `fontFamily`.

---

## 5. Where to Start Debugging (Entry Points)

| Method | File | Start here when… | What it takes | What it does |
|---|---|---|---|---|
| `documentLoaded()` | Views/PdfViewer/Annotations.cshtml | Annotations do not appear after the PDF loads | `arg` containing `documentName` | Retrieves `pdfViewer` instance and runs all `pdfViewer.annotation.addAnnotation(...)` calls |

---

## 6. Public Settings / API

| Property | Type | Default | What it controls |
|---|---|---|---|
| `documentPath` | `string` | `'https://cdn.syncfusion.com/content/pdf/annotations-v2.pdf'` | Which PDF is loaded in the viewer |
| `resourceUrl` | `string` | `'https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib'` | Where the EJ2 PDF Viewer library assets are loaded from |
| `documentLoad` | `string` | `'documentLoaded'` | Client entry point invoked by the viewer after document load |

---

## 7. Testing Checklist

- [ ] **Annotations appear after load** — Manual test: steps to verify... 
  - Open the sample browser route for Annotations.
  - Confirm the PDF loads successfully.
  - Verify highlight/underline/strikethrough/squiggly appear on page 1.
  - Verify line/arrow/rectangle/circle/polygon appear on page 2.
  - Verify measurements and free text appear on pages 3–4.
  - Verify stamps and signature/initial/ink/sticky notes appear on their configured pages.

---

## 8. Change History

| Date | Type | Sections Updated | Files Changed | What changed |
|---|---|---|---|---|
| 2026-04-10 | new-spec | §1-§7 | Views/PdfViewer/Annotations.cshtml, Controllers/PdfViewer/AnnotationsController.cs | Initial spec for client-side annotation injection on `documentLoad`. |

---

## 9. Technical Details

### Main files:
- Views/PdfViewer/Annotations.cshtml
- Controllers/PdfViewer/AnnotationsController.cs

### Depends on:
- EJ2 PDF Viewer client-side `annotation` module via `pdfViewer.annotation.addAnnotation(...)`

### Known issues:
- Large base64 stamp assets can make page load heavier (still injected only after `documentLoad`).

### Environment notes:
- **Standalone mode:** Uses CDN `documentPath` only; no server `serviceUrl` required.
