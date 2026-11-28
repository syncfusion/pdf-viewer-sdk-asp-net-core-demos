# Multi-Format Viewer — Spec & Debugging Map

> **Status:** `complete`
> **Last updated:** 2026-04-10
> **Analyzed files:** Views/PdfViewer/MultiFormatViewer.cshtml

---

## 1. Purpose

This module demonstrates loading multiple supported document formats (PDF, images, and Office documents) into the EJ2 PDF Viewer. It is responsible for:
- Providing a file drop area and Browse button.
- Uploading selected files to the server for conversion (via `api/PdfViewer/LoadFile`).
- Feeding the converted PDF output to the PDF Viewer by setting `viewer.documentPath`.
- Showing progress and enabling an optional `serviceUrl` mode switch.

---

## 2. Key Flags & State

| Flag / State | Type | Set by | Cleared by | What it means |
|---|---|---|---|---|
| `uploadProgressValue`, `pdfViewerProgressValue` | `number` | `onSelect()`, `ajaxRequestSuccess()` | reset after `documentLoaded()` | Used to compute composite progress for the progress bar. |
| `extensions` | `array` | Razor/JS | N/A | Allowed file type extensions for client-side validation. |
| `dropElement` | `object` | JS | N/A | DOM root for uploader drop area (affects UI). |
| `viewer` | `object` | `onSelect()`, `readURL()`, `documentLoaded()`, `change()` | N/A | EJ2 PDF viewer instance (`document.getElementById('pdfViewer').ej2_instances[0]`). |
| `selectedTheme` (from hash) | `string` | `progressLoad(args)` | N/A | Used to set progress bar theme colors. |

---

## 3. How It Should Work (Requirements)

### Requirement: Convert and display selected files in the PDF Viewer

#### Scenario: User selects a supported file
- **GIVEN** A valid file is selected using the uploader (or via drop).
- **WHEN** `onSelect(args)` validates extension/size and calls `formSelectedData(validFiles[0], this)`.
- **THEN** `readURL(liEle, args)` POSTs data to `api/PdfViewer/LoadFile`, and on success updates `viewer.documentPath` and reveals the PDF viewer container.

---

## 4. How It Actually Works (Data Flows)

### Flow 1: File upload + server conversion

`onSelect(args) → readURL(li, args) → FileReader → XMLHttpRequest POST api/PdfViewer/LoadFile → xhr.onload → viewer.documentPath = responseText → show pdfviewer container`

- **Entry points:**
  - `onSelect(args)`
  - `readURL(li, args)`
  - `ajaxRequestSuccess(args)`
  - `documentLoaded()`

- **Client-side validation rules (verbatim):**
  - `extensions.includes(validFiles[0].type)`
  - If `validFiles[0].type != "pdf"` then `validFiles[0].size > 4000000` cancels the operation.

- **EJ2 API calls (verbatim):**
  - `viewer.downloadFileName = args.filesData[0].name`
  - `viewer.exportAnnotationFileName = args.filesData[0].name`
  - `updateProgressBar(totalProgress)` → `uploadProgress.dataBind()`
  - `viewer.documentPath = this.responseText`

- **Server endpoint contract (observable):**
  - `POST` to `window.baseurl + 'api/PdfViewer/LoadFile'`
  - Response text assigned to `viewer.documentPath`.

### Flow 2: Optional serviceUrl usage toggle

`change(args) → viewer.serviceUrl = '' | window.baseurl + 'api/PdfViewer' → viewer.dataBind() → viewer.load(viewer.documentPath, null)`

---

## 5. Where to Start Debugging (Entry Points)

| Method | File | Start here when… | What it takes | What it does |
|---|---|---|---|---|
| `readURL(li, args)` | Views/PdfViewer/MultiFormatViewer.cshtml | Selected file doesn’t render | `args.rawFile` and converted server response | Builds JSON payload, sends XMLHttpRequest to `api/PdfViewer/LoadFile`, then sets `viewer.documentPath`. |
| `change(args)` | Views/PdfViewer/MultiFormatViewer.cshtml | Toggling serviceUrl breaks rendering | checkbox state | Sets `viewer.serviceUrl` and triggers `viewer.load(...)`. |

---

## 6. Public Settings / API

| Property | Type | Default | What it controls |
|---|---|---|---|
| `ejs-uploader` configuration | `client` | N/A | Accepts allowed extensions and triggers `onSelect`. |
| `api/PdfViewer/LoadFile` | `server` | N/A | Converts uploaded file and returns a document URL/value to set as `viewer.documentPath`. |
| `ejs-pdfviewer` attributes | `client` | N/A | `documentLoad="documentLoaded"`, `ajaxRequestSuccess="ajaxRequestSuccess"`, and toolbar items. |

---

## 7. Testing Checklist

- [ ] **Upload conversion** — Manual test:
  - Upload an image (png/jpg) or docx.
  - Verify viewer shows the converted PDF.

- [ ] **Progress bar** — Manual test:
  - Confirm progress updates during upload and render.

- [ ] **ServiceUrl toggle** — Manual test:
  - Flip the checkbox that triggers `change(args)`.
  - Verify viewer reloads correctly.

---

## 8. Change History

| Date | Type | Sections Updated | Files Changed | What changed |
|---|---|---|---|---|
| 2026-04-10 | new-spec | §1-§7 | Views/PdfViewer/MultiFormatViewer.cshtml | Initial spec for multi-format upload conversion + viewer reload. |

---

## 9. Technical Details

### Main files:
- Views/PdfViewer/MultiFormatViewer.cshtml

### Depends on:
- EJ2 PDF Viewer: `documentLoad`, `ajaxRequestSuccess`, `viewer.documentPath`, and `viewer.load(...)`.
- Server conversion endpoint: `api/PdfViewer/LoadFile`.

### Known issues:
- If CORS or server conversion fails, `viewer.documentPath` won’t update and the viewer container may remain hidden.
