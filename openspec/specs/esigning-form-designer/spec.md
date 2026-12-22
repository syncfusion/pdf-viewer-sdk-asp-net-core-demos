# eSigning Form Designer — Spec & Debugging Map

> **Status:** `complete`
> **Last updated:** 2026-04-10
> **Analyzed files:** Views/PdfViewer/ESigningFormDesigner.cshtml, Controllers/PdfViewer/ESigningFormDesigner.cs

---

## 1. Purpose

This module renders the eSigning Form Designer sample. It enables two different users to design a PDF form in the browser by dragging and dropping form fields (signature, initial, textbox, password, checkbox, radio button, dropdown, listbox) onto the PDF pages.

It is NOT responsible for validating signatures or flattening/saving signed PDFs. That responsibility is handled by the eSigning PDF Forms sample (and shared server endpoints it calls).

---

## 2. Key Flags & State

| Flag / State | Type | Set by | Cleared by | What it means |
|---|---|---|---|---|
| `pdfViewer` | `object` | `window.onload` / `documentLoad()` | `N/A` | Cached EJ2 PDF Viewer instance (`document.getElementById('pdfviewer').ej2_instances[0]`). |
| `currentUser` | `string` | `userChange(args)` | `N/A` | Active signer identity (e.g., `andrew@mycompany.com` / `anne@mycompany.com`). |
| `userColor` | `string` | `addFormField(args)` | `N/A` | Background color applied to the form fields created by the active user. |
| `userDetails` | `Array<object>` | initial script | `N/A` | Two-user registry used to track which created fields belong to each user. |
| `currentFieldType` | `string` | `initializeDraggable(...).dragStart` | `N/A` | Field type currently being dragged onto the PDF. |
| `isDropped` | `boolean` | `dragStart` / `pageClick` | `N/A` | Tracks whether a draggable was dropped onto the page (enables `addFormField`). |
| `zoomfactor` | `number` | `initializeDraggable.helper()` / `getCursorAtPosition()` | `N/A` | Used to scale draggable field preview and cursor positioning to current zoom. |
| `defaultZoomFactor` | `boolean` | `documentLoad()` / `getCursorAtPosition()` | `N/A` | Controls whether scaling uses default size or actual viewer zoom factor. |
| `isMobile` | `boolean` | script init | `N/A` | Derived from `ej.base.Browser.isDevice` to tweak layout and sizing. |
| `defaultFieldWidth` / `defaultFieldHeight` | `number` | initial script | `N/A` | Base size for generic fields and scaling calculations. |

---

## 3. How It Should Work (Requirements)

### Requirement: Design form fields for two users

When the user switches toolbar tools and clicks on the PDF, the correct form field is created and tagged with the active user.

#### Scenario: Designer mode starts on document load
- **GIVEN** The PDF viewer loads the design document.
- **WHEN** the viewer calls `documentLoad()`.
- **THEN** `pdfViewer.designerMode = true` and draggable tools are initialized for the supported field types.

#### Scenario: Add a field by selecting a tool and clicking on a page
- **GIVEN** The current tool is one of the supported form field types.
- **WHEN** the user drags the tool and then clicks the page (triggering `pageClick(args)` while `isDropped` is true).
- **THEN** `pdfViewer.formDesignerModule.addFormField(currentFieldType, { bounds: ... })` is called with page coordinates.

#### Scenario: Assign field ownership to the active user
- **GIVEN** A form field was added successfully and `formFieldAdd="addFormField"` is triggered.
- **WHEN** `addFormField(args)` runs.
- **THEN** the newly created field receives `{ customData: { author: 'andrew' | 'anne' } }` and its background color is updated based on `currentUser`.

---

## 4. How It Actually Works (Data Flows)

### Flow 1: Tool selection → drag preview → page click adds field

`documentLoad() → initializeDraggable(...) → pageClick(args) → pdfViewer.formDesignerModule.addFormField(...) → addFormField(args) → author/customData + background update`

- **Entry point:** `documentLoad()` wired from `<ejs-pdfviewer ... documentLoad="documentLoad" ...>` in Views/PdfViewer/ESigningFormDesigner.cshtml
- **Important flags:** `isDropped`, `currentFieldType`, `defaultZoomFactor`
- **Special notes:**
  - The draggable cursor and preview are scaled using `pdfViewer.viewerBase.getZoomFactor()`.
  - Field ownership is applied in `addFormField(args)` using `pdfViewer.retrieveFormFields()` / `pdfViewer.formFieldCollections`.

### Flow 2: Active user switch changes colors and owner metadata

`Dropdown select (userChange) → currentUser update → subsequent addFormField(args) assigns author + background`

- **Entry point:** `userChange(args)`

### Flow 3: Download

`Toolbar click (downloadFile) → pdfViewer.download()`

---

## 5. Where to Start Debugging (Entry Points)

| Method | File | Start here when… | What it takes | What it does |
|---|---|---|---|---|
| `documentLoad()` | Views/PdfViewer/ESigningFormDesigner.cshtml | Designer mode is not enabled / draggable tools don’t work | `pdfviewer` element available | Sets `pdfViewer.designerMode = true` and initializes draggables for all supported field types. |
| `initializeDraggable(element, fieldType)` | Views/PdfViewer/ESigningFormDesigner.cshtml | Drag preview size/position is wrong under zoom | Current `pdfViewer.viewerBase.getZoomFactor()` | Creates draggable helper clone + sets `currentFieldType` and `isDropped`. |
| `pageClick(args)` | Views/PdfViewer/ESigningFormDesigner.cshtml | Clicking the page doesn’t add a field | `isDropped === true`, `currentFieldType` | Calls `pdfViewer.formDesignerModule.addFormField(...)` with bounds. |
| `addFormField(args)` | Views/PdfViewer/ESigningFormDesigner.cshtml | Fields are created but not attributed to the correct user | `args.field.id` and updated `pdfViewer.formFieldCollections` | Updates the newly created field background and sets `customData.author`, then pushes created field into `userDetails[currentUser].fieldIds`. |
| `userChange(args)` | Views/PdfViewer/ESigningFormDesigner.cshtml | Switching users doesn’t update future field metadata | `args.itemData.Mail` | Updates `currentUser` and toolbar UI border color. |

---

## 6. Public Settings / API

| Property | Type | Default | What it controls |
|---|---|---|---|
| `documentPath` | `string` | `https://cdn.syncfusion.com/content/PDFViewer/Fill+and+Sign.pdf` | PDF being edited/annotated in designer mode. |
| `resourceUrl` | `string` | `https://cdn.syncfusion.com/ej2/27.2.2/dist/ej2-pdfviewer-lib` | EJ2 PDF Viewer library asset base URL. |
| `formFieldAdd` | `string` | `'addFormField'` | Event handler invoked after `addFormField` creates a new form field. |
| `pageClick` | `string` | `'pageClick'` | Event handler used to place fields at click coordinates after drag-drop. |
| `toolbarSettings` | `string` | includes `FormDesignerEditTool` | Controls PDF toolbar tools exposed by the viewer. |

---

## 7. Testing Checklist

- [ ] **Designer mode + draggables enabled** — Manual test: load the sample and verify all draggable field tools appear and the designer UI works.
- [ ] **Add each supported field** — Manual test: drag each tool type (SignatureField, InitialField, Textbox, Password, CheckBox, RadioButton, DropDown, ListBox) and click on a page; verify a field appears.
- [ ] **Ownership attribution per user** — Manual test: switch user in the dropdown, add a field, and confirm the field’s background and `customData.author` match the selected user.
- [ ] **Zoom scaling** — Manual test: zoom in/out and verify drag preview size and click placement still land correctly.

---

## 8. Change History

| Date | Type | Sections Updated | Files Changed | What changed |
|---|---|---|---|---|
| 2026-04-10 | new-spec | §1-§7, §9 | Views/PdfViewer/ESigningFormDesigner.cshtml | Initial spec for eSigning Form Designer field drag/drop + user attribution. |

---

## 9. Technical Details

### Main files:
- Views/PdfViewer/ESigningFormDesigner.cshtml
- Controllers/PdfViewer/ESigningFormDesigner.cs

### Depends on:
- EJ2 PDF Viewer `formDesignerModule` APIs (`setFormFieldMode`, `addFormField`, `updateFormField`)
- `ej.base.Draggable` for drag/drop previews

### Known issues:
- Field placement relies on `args.x/args.y` from `pageClick`; incorrect coordinate mapping would typically be caused by zoom-factor drift (`zoomfactor` / `defaultZoomFactor`).

### Environment notes:
- **Standalone mode:** Uses CDN `documentPath` and does not rely on server endpoints for field creation/ownership.
