# eSigning PDF Forms — Spec & Debugging Map

> **Status:** `complete`
> **Last updated:** 2026-04-10
> **Analyzed files:** Views/PdfViewer/ESigningPdfForms.cshtml, Controllers/PdfViewer/ESigningPdfForms.cs

---

## 1. Purpose

This module renders the eSigning PDF Forms sample. It enables two different users to fill required form fields and sign their designated fields (fields are visually distinguished by background color and hidden/readonly depending on the active signer).

It is NOT responsible for designing new form fields; it assumes the PDF already contains form fields created by the eSigning Form Designer sample.

---

## 2. Key Flags & State

| Flag / State | Type | Set by | Cleared by | What it means |
|---|---|---|---|---|
| `pdfViewer` | `object` | `window.onload` / `documentLoad()` | `N/A` | Cached EJ2 PDF Viewer instance (`document.getElementById('pdfviewer').ej2_instances[0]`). |
| `currentUser` | `string` | `userChange(args)` | `N/A` | Active signer email (e.g., `andrew@mycompany.com`, `anne@mycompany.com`). |
| `preventChange` | `boolean` | `validation(currentFormFieldDetails)` path | `updateUserFormField()` | Used to stop user switching when validation fails (the code sets `args.cancel = true` in `userChange`). |
| `state` | `boolean` | `validation(...)` | `N/A` | Indicates validation dialog state (prevents some updates in `updateUserFormField`). |
| `fileName` | `string` | script init | `N/A` | Used to derive download naming in `finishSigning()`. |
| `dialogObj` | `object` | `modalCreated()` | `N/A` | Stores EJ2 dialog instance used to show validation messages. |
| `formFieldCollections` | `Array<object>` | `updateUserFormField()` | `N/A` | Viewer form field collection used to filter by `customData.author`. |
| `otherFormFieldDetails` / `currentFormFieldDetails` | `Array<object>` | `updateUserFormField()` | `N/A` | Field subsets for the inactive and active users, respectively. |
| `andrewBackground` / `anneBackground` / `finishedBackground` | `string` | script init | `N/A` | Background colors applied for editing vs completed signing. |

---

## 3. How It Should Work (Requirements)

### Requirement: Two-user filling + signing flow

When a user selects their identity, the viewer updates which fields are editable/visible. When required fields are filled, “Finish Signing” is enabled and flattening occurs.

#### Scenario: User identity switch updates field visibility and editability
- **GIVEN** The dropdown selection changes to a different user.
- **WHEN** `userChange(args)` runs and calls `updateUserFormField()`.
- **THEN** fields belonging to the selected user become editable (readonly flags toggled), while the other user’s fields become readonly/hidden based on current values.

#### Scenario: Required field validation toggles Finish Signing
- **GIVEN** The user edits form fields.
- **WHEN** `fieldChange(args)` fires via `formFieldPropertiesChange`.
- **THEN** it computes `allFieldsValid` and sets `e-pv-e-sign-finishSigning.disabled = !allFieldsValid`.

#### Scenario: Finish signing flattens fields and reloads
- **GIVEN** All required fields are valid.
- **WHEN** the user clicks “Finish Signing” (calls `finishSigning()`).
- **THEN** the sample flattens form fields using the `api/PdfViewer/FlattenDownload` endpoint, downloads the flattened PDF, reloads it in the viewer, and disables further signing UI.

---

## 4. How It Actually Works (Data Flows)

### Flow 1: Identity dropdown → filter fields by author → update readonly/visibility

`userChange(args) → updateUserFormField() → pdfViewer.formDesigner.updateFormField(...) + pdfViewer.formDesignerModule.updateFormField(...) → fields for active user become editable; other user fields become readonly/hidden`

- **Entry point:** `userChange(args)` wired from `<e-dropdownlist ... select="userChange" ...>`
- **Important flags:** `preventChange`, `state`, `currentUser`

### Flow 2: Field edits → validate required constraints → toggle Finish Signing

`formFieldPropertiesChange (fieldChange) → compute allFieldsValid → document.getElementById('e-pv-e-sign-finishSigning').disabled`

- **Entry point:** `fieldChange(args)`
- **Important logic:**
  - Checks `form.isRequired`
  - Handles Checkbox and RadioButton as special cases
  - For other types: `!form.value` / empty string
  - Ensures DropdownList has `form.value.length !== 0`

### Flow 3: Finish signing → save as blob → POST FlattenDownload → reload flattened PDF

`finishSigning() → pdfViewer.saveAsBlob() → convertBlobToBase64(blob) → POST api/PdfViewer/FlattenDownload → receive data URL → createBlobFromBase64(...) → downloadDocument(blobUrl) → pdfViewer.load(updatedPdf, null) → disable UI`

- **Entry point:** `finishSigning()`
- **Server endpoint:** `POST api/PdfViewer/FlattenDownload`
- **Special notes:**
  - `finishSigning()` first updates field background color to `finishedBackground`.
  - After successful flattening/reload, it disables the dropdown (`e-pv-e-sign-employees`) and disables `e-pv-e-sign-finishSigning`.

### Flow 4: Validation dialog

`modalCreated() → dlgButtonClick() → dialogObj.hide()`

---

## 5. Where to Start Debugging (Entry Points)

| Method | File | Start here when… | What it takes | What it does |
|---|---|---|---|---|
| `documentLoad()` | Views/PdfViewer/ESigningPdfForms.cshtml | Fields don’t reflect the active user state on load | viewer instance | Sets `pdfViewer.designerMode = false` and calls `updateUserFormField()`. |
| `userChange(args)` | Views/PdfViewer/ESigningPdfForms.cshtml | Switching users doesn’t update editability/visibility | `args.itemData.Mail` | Updates `currentUser`, then calls `updateUserFormField()`. Also cancels change if `preventChange` is enabled. |
| `updateUserFormField()` | Views/PdfViewer/ESigningPdfForms.cshtml | Wrong fields are editable/hidden for the active user | `formFieldCollections.customData.author` | Filters fields by `customData.author` and updates readonly/background/visibility via `formDesigner.updateFormField` and `formDesignerModule.updateFormField`. |
| `fieldChange(args)` | Views/PdfViewer/ESigningPdfForms.cshtml | Finish Signing never enables (or enables too early) | `pdfViewer.formFieldCollections` | Computes `allFieldsValid` based on required field constraints and updates the Finish button enabled state. |
| `finishSigning()` | Views/PdfViewer/ESigningPdfForms.cshtml | Flattening or reload fails; download not produced | all required fields valid | Calls `pdfViewer.saveAsBlob()`, posts base64 to `api/PdfViewer/FlattenDownload`, then downloads and reloads the flattened PDF. |

---

## 6. Public Settings / API

| Property | Type | Default | What it controls |
|---|---|---|---|
| `documentPath` | `string` | `https://cdn.syncfusion.com/content/pdf/eSign_filling.pdf` | PDF containing the form fields to be filled and signed. |
| `resourceUrl` | `string` | `https://cdn.syncfusion.com/ej2/27.2.2/dist/ej2-pdfviewer-lib` | EJ2 PDF Viewer library asset base URL. |
| `formFieldPropertiesChange` | `string` | `'fieldChange'` | Fires validation and toggles Finish Signing. |
| `e-pv-e-sign-finishSigning` click | `handler` | `finishSigning` | Triggers flattening + reload. |
| `POST api/PdfViewer/FlattenDownload` | `endpoint` | N/A | Accepts `{ base64String: ... }` data URL and returns a flattened data URL. |

---

## 7. Testing Checklist

- [ ] **Initial field editability** — Manual test: open the sample and confirm fields for the default user are editable and other user fields are readonly/hidden appropriately.
- [ ] **Switch user flow** — Manual test: change dropdown selection; ensure readonly/background/visibility switches correctly and prevents switching if required fields are invalid.
- [ ] **Finish Signing enabling** — Manual test: leave required fields empty and confirm Finish Signing stays disabled; fill required fields and confirm it enables.
- [ ] **Flatten + reload** — Manual test: click Finish Signing; verify a flattened PDF is downloaded and the viewer reloads the updated PDF; verify dropdown/finish button become disabled.

---

## 8. Change History

| Date | Type | Sections Updated | Files Changed | What changed |
|---|---|---|---|---|
| 2026-04-10 | new-spec | §1-§7, §9 | Views/PdfViewer/ESigningPdfForms.cshtml, Controllers/PdfViewer/ESigningPdfForms.cs | Initial spec for two-user eSigning fill + Finish Signing flatten/reload. |

---

## 9. Technical Details

### Main files:
- Views/PdfViewer/ESigningPdfForms.cshtml
- Controllers/PdfViewer/ESigningPdfForms.cs

### Depends on:
- EJ2 PDF Viewer `formDesigner` / `formDesignerModule` update APIs (`updateFormField`, `formDesignerModule.updateFormField`, visibility/readOnly/background changes)
- Server endpoint `api/PdfViewer/FlattenDownload` (in Controllers/PdfViewer/DefaultController.cs)

### Known issues:
- Field filtering depends on `form.customData.author` values being exactly `andrew` and `anne`.

### Environment notes:
- **Server-dependent behavior:** flattening uses `POST api/PdfViewer/FlattenDownload`.
