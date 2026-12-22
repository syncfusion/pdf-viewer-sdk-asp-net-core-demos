# Read-Only — Spec & Debugging Map

> **Status:** `complete`
> **Last updated:** 2026-04-10
> **Analyzed files:** Views/PdfViewer/ReadOnly.cshtml

---

## 1. Purpose

This module demonstrates how to configure EJ2 PDF Viewer in read-only mode for form fields and annotations. It is responsible for:
- Instantiating `ejs-pdfviewer` with restricted toolbar/annotation capabilities.
- Enforcing form field immutability after the PDF loads by calling the form designer module.

---

## 2. Key Flags & State

| Flag / State | Type | Set by | Cleared by | What it means |
|---|---|---|---|---|
| `documentLoad()` | `function` | `documentLoad="documentLoad"` | N/A | Runs after the viewer loads the document to apply read-only behavior. |
| `viewer` | `object` | `documentLoad()` | N/A | Cached viewer instance from `document.getElementById('pdfviewer').ej2_instances[0]`. |
| `formField` (`formFieldCollections`) | `array` | `retrieveFormFields()` | N/A | List of form fields in the loaded PDF. |
| `IsLock` in `annotationSettings` | `boolean` | Razor `annotationSettings` | N/A | Locks the annotation settings when the viewer loads. |

---

## 3. How It Should Work (Requirements)

### Requirement: Make all form fields read-only after load

#### Scenario: PDF loads successfully
- **GIVEN** The user opens the Read-Only sample.
- **WHEN** The viewer fires `documentLoad="documentLoad"`.
- **THEN** The sample retrieves all form fields and updates each field via `viewer.formDesignerModule.updateFormField(...)` with `isReadOnly: true`.

---

## 4. How It Actually Works (Data Flows)

### Flow 1: Apply read-only mode to all form fields

`ejs-pdfviewer loads document → documentLoad() (Views/PdfViewer/ReadOnly.cshtml) → viewer.retrieveFormFields() → viewer.formDesignerModule.updateFormField(..., { isReadOnly: true })`

- **Entry point:** `documentLoad()` in Views/PdfViewer/ReadOnly.cshtml
- **Important flags:** `annotationSettings` uses `IsLock = true` and the viewer disables sticky notes and annotation toolbar.
- **EJ2 API calls (verbatim):**
  - `viewer.retrieveFormFields()`
  - `viewer.formDesignerModule.updateFormField(viewer.formFieldCollections[x], { isReadOnly: true })`

---

## 5. Where to Start Debugging (Entry Points)

| Method | File | Start here when… | What it takes | What it does |
|---|---|---|---|---|
| `documentLoad()` | Views/PdfViewer/ReadOnly.cshtml | Form fields remain editable after load | none | Retrieves form fields and applies `{ isReadOnly: true }` to each form field collection entry. |

---

## 6. Public Settings / API

| Property | Type | Default | What it controls |
|---|---|---|---|
| `documentPath` | `string` | `https://cdn.syncfusion.com/content/pdf/restricted-formfield.pdf` | PDF loaded in the viewer. |
| `resourceUrl` | `string` | `https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib` | Viewer library assets. |
| `annotationSettings` | `PdfViewerAnnotationSettings` | `IsLock = true` | Locks annotation settings. |
| `documentLoad` | `string` | `"documentLoad"` | Client callback invoked after the PDF loads. |
| `enableDownload` | `boolean` | `false` | Disables download option in viewer UI. |

---

## 7. Testing Checklist

- [ ] **Verify form fields are read-only** — Manual test:
  - Open the Read-Only sample.
  - Click into any form field.
  - Confirm no value changes are possible.

- [ ] **Verify annotation toolbar restrictions** — Manual test:
  - Confirm the annotation toolbar is disabled and sticky notes annotations are disabled.

---

## 8. Change History

| Date | Type | Sections Updated | Files Changed | What changed |
|---|---|---|---|---|
| 2026-04-10 | new-spec | §1-§7 | Views/PdfViewer/ReadOnly.cshtml | Initial spec for applying read-only form fields via `documentLoad()`. |

---

## 9. Technical Details

### Main files:
- Views/PdfViewer/ReadOnly.cshtml

### Depends on:
- EJ2 PDF Viewer client APIs: `retrieveFormFields()` and `formDesignerModule.updateFormField(...)`.

### Environment notes:
- **Standalone mode:** Uses CDN `documentPath` and no server-side `serviceUrl` calls from this view.
