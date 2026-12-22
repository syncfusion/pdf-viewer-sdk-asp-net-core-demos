# Visible Digital Signature — Spec & Debugging Map

> **Status:** `complete`
> **Last updated:** 2026-04-10
> **Analyzed files:** Controllers/PdfViewer/VisibleDigitalSignatureController.cs, Views/PdfViewer/VisibleDigitalSignature.cshtml

---

## 1. Purpose

This module demonstrates how to apply a visible (appearance-rich) digital signature to a PDF using EJ2 PDF Viewer client APIs and server-side signature validation/signing endpoints. It is responsible for collecting signature appearance inputs (image, signer details, digest/signature type, display mode, bounds) and sending them to server endpoints to generate and validate a certified signature. It is not responsible for implementing cryptography itself; cryptographic signing/validation is performed by the server APIs.

---

## 2. Key Flags & State

| Flag / State | Type | Set by | Cleared by | What it means |
|---|---|---|---|---|
| `selectedTab` | `number` | `setActiveTab(index)` | `setActiveTab(index)` | Whether the user is creating a new signature (`0`) or selecting an existing signature field (`1`). |
| `selectedImageIndex` | `number` | `handleImageClick(args, index)` / `onFileSuccess(args)` | `N/A` | Tracks which uploaded signature image is currently selected. |
| `signatureType` | `string` | dropdown change handler (`visibleSign_dropdown_signatureType`) | `N/A` | Server signature standard (CAdES/CMS) sent in request. |
| `displayMode` | `string` | dropdown change handler (`visibleSign_dropdown_displayMode`) | `N/A` | Determines visible appearance details; impacts `imagedata` inclusion. |
| `digestAlgorithm` | `string` | dropdown change handler (`digestAlgorithms`) | `N/A` | Hash algorithm sent to the signing API. |
| `has signature images` (effective) | `boolean` | `imageUrls.length === 0` check in `documentLoaded(args)` | `N/A` | Whether a non-default signature image is present; impacts request behavior. |
| `msgSuccess.visible` | `boolean` | `documentLoaded(args)` | `documentLoaded(args)` | Toggles the “all signatures are valid” message. |
| `msgWarning.visible` | `boolean` | `documentLoaded(args)` | `N/A` | Toggles the “at least one signature has problem” message. |
| `msgError.visible` | `boolean` | `documentLoaded(args)` | `N/A` | Toggles the “document modified / invalid signature” message. |
| `documentData` | `any` | `documentLoaded(args)` and `signDocument()` callbacks | `N/A` | Base64 document data returned by server used for validation and reload. |

---

## 3. How It Should Work (Requirements)

### Requirement: Validate signature status after the PDF loads

When the document is loaded, the sample should call validation on the server and show the correct status message, enabling/disabling the UI appropriately.

#### Scenario: Validation returns one of the success/warning/error states
- **GIVEN** The user has opened the Visible Digital Signature sample.
- **WHEN** `documentLoaded(args)` runs after the viewer loads the document.
- **THEN** The client sends `documentData` to `api/PdfViewer/ValidateSignature` and updates `msgSuccess/msgWarning/msgError` and disables/enables toolbar buttons based on `body.successVisible/body.warningVisible/body.errorVisible/body.downloadVisibility`.

### Requirement: Sign the document with the selected appearance settings

When the user clicks “Sign Document”, the sample should generate a request payload from the current UI input state, call the server signing endpoint, and reload the signed PDF.

#### Scenario: User completes inputs and clicks “Sign Document”
- **GIVEN** A signature configuration is selected (new signature vs existing field).
- **WHEN** The user clicks the “Sign Document” button calling `signDocument()`.
- **THEN** The sample calls `viewer.saveAsBlob()` and POSTs to `api/PdfViewer/AddVisibleSignature`, then reloads the returned signed document with `viewer.load(...)` and updates `viewer.fileName` / `viewer.downloadFileName`.

---

## 4. How It Actually Works (Data Flows)

### Flow 1: Validate existing signatures on document load

`ejs-pdfviewer triggers documentLoaded → documentLoaded(args) (Views/PdfViewer/VisibleDigitalSignature.cshtml) → fetch(api/PdfViewer/ValidateSignature) (Views/PdfViewer/VisibleDigitalSignature.cshtml) → update messages and disable UI (Views/PdfViewer/VisibleDigitalSignature.cshtml)`

- **Entry point:** `<ejs-pdfviewer ... documentLoad="documentLoaded" ...>` and `function documentLoaded(args)`
- **Important flags:** `imageUrls.length`, `body.successVisible/body.warningVisible/body.errorVisible/body.downloadVisibility`
- **EJ2 API calls (verbatim):**
  - `viewer.download()` (indirect; used in toolbar handler)
  - `viewer.load(request.responseText, null)` (used in `signDocument`, not in this flow)
- **Client/server contract (observable):**
  - Request: `POST` with JSON `{ documentData: documentData }`
  - Endpoint: `api/PdfViewer/ValidateSignature`
  - Response shape used by UI: `{ successVisible, warningVisible, errorVisible, downloadVisibility, message }`

### Flow 2: Apply visible digital signature and reload signed PDF

`User clicks “Sign Document” → signDocument(args) (Views/PdfViewer/VisibleDigitalSignature.cshtml) → viewer.saveAsBlob() (EJ2 PDF Viewer) → FileReader → XMLHttpRequest POST api/PdfViewer/AddVisibleSignature → viewer.load(...) → viewer.fileName/viewer.downloadFileName set`

- **Entry point:** `signDocument(args)` invoked by button `onclick="signDocument()"`
- **Important flags:** `selectedTab`, `descriptionCheckboxes[...] .checked`, `displayModeDropdown.value !== displayModes[2]`, `document.getElementById(...).ej2_instances[0].checked`
- **EJ2 API calls (verbatim):**
  - `viewer.saveAsBlob()`
  - `viewer.load(request.responseText, null)`
  - `viewer.download()` (via `toolbarClickHandler` when clicking the download item)
  - `viewer.fileName = fileName`
  - `viewer.downloadFileName = fileName`
- **Server endpoints used:**
  - `window.baseurl + "api/PdfViewer/AddVisibleSignature"`
  - `window.baseurl + 'api/PdfViewer/ValidateSignature'`

### Flow 3: Build request payload from UI state

`signDocument() → getRequestBody(pdfData) (Views/PdfViewer/VisibleDigitalSignature.cshtml) → return jsonObject → sent to server`

- **Entry point:** `getRequestBody(pdfData)`
- **Special notes:**
  - When `selectedTab === 0`, request sets `isSignatureField = false` and includes `signatureBounds` as JSON string `{ x, y, height, width }`.
  - When `selectedTab === 1`, request sets `isSignatureField = true` (no bounds sent in this branch).
  - When the image checkbox is checked and display mode is not “Signer details only”, request includes `imagedata` from `imageUrls[selectedImageIndex]`.

---

## 5. Where to Start Debugging (Entry Points)

| Method | File | Start here when… | What it takes | What it does |
|---|---|---|---|---|
| `documentLoaded(args)` | Views/PdfViewer/VisibleDigitalSignature.cshtml | Messages/disabled state are wrong after loading | `args` including `args.documentName` | Runs validation request to `api/PdfViewer/ValidateSignature` and updates `msgSuccess/msgWarning/msgError` and download/sign button enabled states |
| `signDocument(args)` | Views/PdfViewer/VisibleDigitalSignature.cshtml | Signing does nothing or viewer does not reload | none | Calls `viewer.saveAsBlob()`, POSTs to `api/PdfViewer/AddVisibleSignature`, and reloads signed PDF |
| `getRequestBody(pdfData)` | Views/PdfViewer/VisibleDigitalSignature.cshtml | Server complains about missing/incorrect request fields | `pdfData` string | Builds JSON body including `pdfdata`, `signatureType`, `displayMode`, `digestAlgorithm`, and appearance details |

---

## 6. Public Settings / API

| Property | Type | Default | What it controls |
|---|---|---|---|
| `documentPath` | `string` | `'https://cdn.syncfusion.com/content/pdf/visible-digital-signature.pdf'` | Which PDF is loaded |
| `resourceUrl` | `string` | `'https://cdn.syncfusion.com/ej2/27.2.2/dist/ej2-pdfviewer-lib'` | PDF Viewer library CDN base |
| `documentLoad` | `string` | `'documentLoaded'` | Client entry point that triggers validation |
| `enableToolbar` | `boolean` | `false` | Hides built-in PDF Viewer toolbar |
| `enableAnnotationToolbar` | `boolean` | `false` | Hides annotation toolbar |
| Signature display controls (`signatureType`, `displayMode`, `digestAlgorithm`) | `string` | `CAdES`, `With signer details`, `SHA256` | Controls payload for `api/PdfViewer/AddVisibleSignature` |

---

## 7. Testing Checklist

- [ ] **Validate signature status** — Manual test: steps to verify...
  - Open the Visible Digital Signature sample.
  - Confirm the viewer loads and the server validation runs.
  - Verify only the correct message (`Success`, `Warning`, or `Error`) becomes visible.
  - Verify the sign button state matches validation flags.

- [ ] **Sign and reload document** — Manual test: steps to verify...
  - Upload/select a signature image (or keep default).
  - Ensure a signature configuration is set (new signature vs existing field).
  - Click “Sign Document”.
  - Confirm the viewer reloads the signed PDF and download works.

---

## 8. Change History

| Date | Type | Sections Updated | Files Changed | What changed |
|---|---|---|---|---|
| 2026-04-10 | new-spec | §1-§7 | Views/PdfViewer/VisibleDigitalSignature.cshtml, Controllers/PdfViewer/VisibleDigitalSignatureController.cs | Initial spec for visible signature signing + validation flows |

---

## 9. Technical Details

### Main files:
- Views/PdfViewer/VisibleDigitalSignature.cshtml
- Controllers/PdfViewer/VisibleDigitalSignatureController.cs
- Server signing/validation API implementation lives in the shared `api/PdfViewer/*` controller (see DefaultController for `AddVisibleSignature` and `ValidateSignature`).

### Depends on:
- EJ2 PDF Viewer client: `viewer.saveAsBlob()`, `viewer.load(...)`, `viewer.download()`
- Server endpoints:
  - `api/PdfViewer/AddVisibleSignature`
  - `api/PdfViewer/ValidateSignature`

### Known issues:
- If request payload fields (like `imagedata` or `signatureBounds`) do not match server expectations, signing may fail and the viewer will not reload.

### Environment notes:
- **Server-required mode:** This sample requires reachable `serviceUrl`-backed endpoints (`AddVisibleSignature`, `ValidateSignature`) and uses `window.baseurl` to construct URLs.
