# Invisible Digital Signature — Spec & Debugging Map

> **Status:** `complete`
> **Last updated:** 2026-04-10
> **Analyzed files:** Views/PdfViewer/InvisibleDigitalSignature.cshtml, Controllers/PdfViewer/InvisibleDigitalSignatureController.cs, Controllers/PdfViewer/DefaultController.cs

---

## 1. Purpose

This module renders the Invisible Digital Signature sample. It allows a user to upload a PDF containing a signature field, digitally sign it programmatically (using a server certificate), then validate the produced signatures and update the UI messages and download availability.

It is NOT responsible for drawing a visible signature; it focuses on invisible/digital signature validation and certificate-based signing.

---

## 2. Key Flags & State

| Flag / State | Type | Set by | Cleared by | What it means |
|---|---|---|---|---|
| `toolbarObj` | `object` | `created(args)` | `N/A` | EJ2 toolbar instance (`topToolbar`). |
| `viewer` | `object` | `created(args)` | `N/A` | EJ2 PDF Viewer instance (`pdfviewer`). |
| `msgWarning` / `msgError` / `msgSuccess` | `object` | `created(args)` | `N/A` | EJ2 message components used to display validation results. |
| `documentData` | `string` | `signDocument(args)` and `readFile(args)` and `documentLoaded(args)` | `N/A` | Holds a data URL containing the current PDF used for `ValidateSignature`. |
| `hasDigitalSignature` | `boolean` | initialized as `false` (and used for gating) | `N/A` | Tracks whether the document already has a digital signature (used to prevent re-enabling signing). |
| `signBtnDisabled` / `downloadBtnDisabled` | `boolean` (Razor) | server view init | `N/A` | Sets initial enabled/disabled state of toolbar items. |
| `addSignatureUrl` | `string` | script init | `N/A` | `window.baseurl + "api/PdfViewer/AddSignature"` endpoint. |
| `fileName` | `string` | `readFile(args)` / `documentLoaded(args)` | `N/A` | Used for `viewer.fileName` and download naming. |

---

## 3. How It Should Work (Requirements)

### Requirement: Upload → sign via API → validate via API → update UI

When all signature fields in the PDF are filled, the user can finish signing. The viewer then posts the PDF to the server to apply a digital signature, reloads the signed PDF, and validates signatures.

#### Scenario: User uploads a PDF and selects it in the viewer
- **GIVEN** The user clicks “Open file”.
- **WHEN** the hidden file input change triggers `readFile(args)`.
- **THEN** the sample loads the uploaded PDF into the viewer, sets `documentData`, and updates the viewer file naming.

#### Scenario: Finish Signing enabled only when all signature fields are signed
- **GIVEN** The PDF contains signature fields.
- **WHEN** the viewer triggers `addSignature(args)` after field changes.
- **THEN** the sample counts filled SignatureField instances and enables the “Complete Signing” toolbar item only when all signature fields have values.

#### Scenario: Finish Signing applies a digital signature via server API
- **GIVEN** Finish Signing is enabled and the current PDF contains filled signature fields.
- **WHEN** the user clicks “Complete Signing” (`signDocument(args)`).
- **THEN** it saves the viewer PDF as a blob, posts base64 to `api/PdfViewer/AddSignature`, reloads the returned signed PDF, disables signing, and enables download.

#### Scenario: Validate signature and show messages after document load
- **GIVEN** A PDF is loaded into the viewer.
- **WHEN** `documentLoaded(args)` runs.
- **THEN** it posts `documentData` to `api/PdfViewer/ValidateSignature` and toggles success/warning/error messages and toolbar enablement based on response.

---

## 4. How It Actually Works (Data Flows)

### Flow 1: Upload PDF → load viewer and prepare validation payload

`openDocument() → readFile(args) → FileReader.readAsDataURL(uploadedFile) → documentData = uploadedFileUrl → viewer.load(uploadedFileUrl, null) → viewer.fileName/downloadFileName set`

- **Entry point:** `readFile(args)` (wired to `fileUpload` change in `created(args)`)

### Flow 2: Signature field changes → enable Complete Signing

`addSignature(args) → viewer.retrieveFormFields() → count SignatureField types and filled values → toolbarObj.items[1].disabled toggled`

- **Entry point:** `addSignature(args)` (wired as `addSignature="addSignature"` in the viewer)

### Flow 3: Complete Signing → POST AddSignature → reload signed PDF

`signDocument(args) → viewer.saveAsBlob() → convert Blob to base64 → POST api/PdfViewer/AddSignature({ base64String }) → xhr.status===200 → viewer.load(responseText, null) → disable sign button + enable download`

- **Entry point:** `signDocument(args)`
- **Server contract:**
  - Request JSON: `{ base64String: <dataURLOrBase64 data> }` (client sends `data:application/pdf;base64,...`)
  - Response: `data:application/pdf;base64,...`

### Flow 4: documentLoaded → POST ValidateSignature → update messages/buttons

`documentLoaded(args) → fetch api/PdfViewer/ValidateSignature({ documentData }) → parse JSON response (successVisible/warningVisible/errorVisible/downloadVisibility/message) → msg*.content/visible updates + toolbar items enablement`

- **Entry point:** `documentLoaded(args)` wired from `<ejs-pdfviewer ... documentLoad="documentLoaded" ...>`
- **Important endpoint:** `POST api/PdfViewer/ValidateSignature`

---

## 5. Where to Start Debugging (Entry Points)

| Method | File | Start here when… | What it takes | What it does |
|---|---|---|---|---|
| `created(args)` | Views/PdfViewer/InvisibleDigitalSignature.cshtml | Toolbar/message components are null or file upload handler doesn’t run | DOM elements exist | Initializes `viewer`/`toolbarObj`/messages; attaches `fileUpload` change listener. |
| `openDocument()` | Views/PdfViewer/InvisibleDigitalSignature.cshtml | File picker doesn’t open | `fileUpload` element | Triggers click on hidden file input. |
| `readFile(args)` | Views/PdfViewer/InvisibleDigitalSignature.cshtml | Uploaded PDF not displayed; documentData missing | Selected file | Reads PDF as data URL, sets `documentData`, calls `viewer.load`. |
| `addSignature(args)` | Views/PdfViewer/InvisibleDigitalSignature.cshtml | Complete Signing button doesn’t enable after signing all fields | PDF form fields | Counts filled `SignatureField` values and enables/disables toolbar item. |
| `signDocument(args)` | Views/PdfViewer/InvisibleDigitalSignature.cshtml | Signing fails / signed PDF doesn’t reload | All signature fields filled | Posts blob to `api/PdfViewer/AddSignature` and reloads returned signed PDF. |
| `documentLoaded(args)` | Views/PdfViewer/InvisibleDigitalSignature.cshtml | Wrong validation messages or wrong download enablement | `documentData` available | Calls `api/PdfViewer/ValidateSignature` and toggles messages and buttons. |
| `downloadClicked(args)` | Views/PdfViewer/InvisibleDigitalSignature.cshtml | Download button enabled but download doesn’t happen | viewer state | Calls `viewer.download()`. |

---

## 6. Public Settings / API

| Property | Type | Default | What it controls |
|---|---|---|---|
| `documentPath` | `string` | `https://cdn.syncfusion.com/content/pdf/InvisibleDigitalSignature.pdf` | Initial PDF loaded by the sample. |
| `resourceUrl` | `string` | `https://cdn.syncfusion.com/ej2/27.2.2/dist/ej2-pdfviewer-lib` | EJ2 PDF Viewer asset base URL. |
| `addSignature` | `string` | `'addSignature'` | Viewer event used to gate enabling of signing. |
| `documentLoad` | `string` | `'documentLoaded'` | Client entry point used to validate signatures. |
| `POST api/PdfViewer/AddSignature` | `endpoint` | N/A | Accepts `{ base64String: ... }` and returns signed PDF as a data URL. |
| `POST api/PdfViewer/ValidateSignature` | `endpoint` | N/A | Accepts `{ documentData: <dataURL string> }` and returns validation flags + `message` + download visibility. |

---

## 7. Testing Checklist

- [ ] **Open file + load** — Manual test: click “Open file”, upload a PDF with a signature field, confirm the viewer loads it.
- [ ] **Complete Signing enablement** — Manual test: fill all signature fields; verify toolbar “Complete Signing” becomes enabled.
- [ ] **Sign via API** — Manual test: click “Complete Signing”; verify the viewer reloads a signed PDF and download becomes enabled.
- [ ] **Validate signature outcomes** — Manual test:
  - Sign and then modify the document before signing reload: expect error message.
  - Use an untrusted signature situation: expect warning message.
  - Use valid signature: expect success message.

---

## 8. Change History

| Date | Type | Sections Updated | Files Changed | What changed |
|---|---|---|---|---|
| 2026-04-10 | new-spec | §1-§7, §9 | Views/PdfViewer/InvisibleDigitalSignature.cshtml, DefaultController.cs | Initial spec for server-driven invisible digital signature signing + validation flow. |

---

## 9. Technical Details

### Main files:
- Views/PdfViewer/InvisibleDigitalSignature.cshtml
- Controllers/PdfViewer/InvisibleDigitalSignatureController.cs
- Controllers/PdfViewer/DefaultController.cs

### Depends on:
- EJ2 PDF Viewer form field APIs: `viewer.retrieveFormFields()`, `viewer.saveAsBlob()`, `viewer.load()`, `viewer.download()`
- Server endpoints implemented in `Controllers/PdfViewer/DefaultController.cs`:
  - `POST api/PdfViewer/AddSignature`
  - `POST api/PdfViewer/ValidateSignature`

### Known issues:
- `hasDigitalSignature` is initialized to `false` and must be updated consistently to prevent repeated enablement logic.

### Environment notes:
- **Server-dependent behavior:** relies on `api/PdfViewer/AddSignature` and `api/PdfViewer/ValidateSignature` reachability under `window.baseurl`.
