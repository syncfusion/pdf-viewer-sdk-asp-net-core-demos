# Document List — Spec & Debugging Map

> **Status:** `complete`
> **Last updated:** 2026-04-10
> **Analyzed files:** Views/PdfViewer/DocumentList.cshtml

---

## 1. Purpose

This module demonstrates rendering a list of available PDF documents and opening a selected document in an EJ2 PDF Viewer inside a dialog. It is responsible for:
- Fetching the list of PDF records server-side (via `PdfDocumentList.GetAllRecords()`).
- Handling “View” and “Edit” actions from the grid.
- Creating/configuring an `ejs-pdfviewer` instance within `ejs-dialog`.

---

## 2. Key Flags & State

| Flag / State | Type | Set by | Cleared by | What it means |
|---|---|---|---|---|
| `dialogObj` | `object` | `dialogCreated()` | N/A | The dialog instance that hosts the PDF viewer. |
| `pdfviewer` | `object` | `viewerCreated()` | N/A | Cached viewer instance inside the dialog. |
| `currentMode` | `string` | `onActionClick(mode, el)` | N/A | Either `View` or `Edit`. Drives viewer settings. |
| `file` / `fileName` | `string` | `onActionClick` | N/A | The selected document URL and display name. |
| `enable.checked` and `position.checked` | `boolean` | UI checkboxes | N/A | Control whether `serviceUrl` is used (View/Edit depends on these flows). |

---

## 3. How It Should Work (Requirements)

### Requirement: Open documents in a dialog and switch between view/edit behavior

#### Scenario: User clicks “View”
- **GIVEN** The sample grid is displayed.
- **WHEN** A user clicks the “View” icon which calls `onActionClick('View', this)`.
- **THEN** The dialog header is set to the file name, the viewer is configured for a locked/read-only experience, and the viewer loads the selected file.

#### Scenario: User clicks “Edit”
- **GIVEN** The sample grid is displayed.
- **WHEN** a user clicks the “Edit” icon which calls `onActionClick('Edit', this)`.
- **THEN** The viewer toolbar, annotation editing, and form field designer modes are enabled and the selected file is loaded.

---

## 4. How It Actually Works (Data Flows)

### Flow 1: Dialog and viewer instance initialization

`dialogCreated() → viewerCreated() → onActionClick() → dialogObj.show() → pdfviewer.dataBind() → pdfviewer.load(file, null)`

- **Entry points:**
  - `dialogCreated()` (dialog created callback)
  - `viewerCreated()` (pdfviewer created callback)
  - `onActionClick(mode, el)` (action click handler)

- **EJ2 API calls (verbatim):**
  - `dialogObj.header = fileName`
  - `dialogObj.show()`
  - `pdfviewer.dataBind()`
  - `pdfviewer.load(file, null)`

### Flow 2: Viewer mode configuration (View vs Edit)

`onActionClick('View'|'Edit', el) → set viewer properties (enableStickyNotesAnnotation, enableAnnotationToolbar, isFormDesignerToolbarVisible, toolbarSettings, annotationSettings, textFieldSettings, ... )`

- **Important toggles (View mode):**
  - `pdfviewer.enableStickyNotesAnnotation = false`
  - `pdfviewer.enableAnnotationToolbar = false`
  - `pdfviewer.isFormDesignerToolbarVisible = false`
  - `pdfviewer.annotationSettings = { isLock: true, author: 'Guest' }`
  - `pdfviewer.textFieldSettings = { isReadOnly: true }` and similar for radio/dropdown/checkbox/signature/initial/list/password
  - `pdfviewer.contextMenuOption = 'None'`

- **Important toggles (Edit mode):**
  - `pdfviewer.enableStickyNotesAnnotation = true`
  - `pdfviewer.enableAnnotationToolbar = true`
  - `pdfviewer.designerMode`-related configuration via form designer toolbar settings
  - `pdfviewer.annotationSettings = { isLock: false, author: 'Guest' }`
  - `pdfviewer.textFieldSettings = { isReadOnly: false }` and similar for other field types
  - `pdfviewer.contextMenuOption = 'RightClick'`

---

## 5. Where to Start Debugging (Entry Points)

| Method | File | Start here when… | What it takes | What it does |
|---|---|---|---|---|
| `onActionClick(mode, el)` | Views/PdfViewer/DocumentList.cshtml | Dialog opens but PDF doesn’t load or wrong mode appears | DOM element with `data-file` and `data-filename` | Sets dialog header and configures viewer for View/Edit before calling `pdfviewer.load(file, null)`. |

---

## 6. Public Settings / API

| Property | Type | Default | What it controls |
|---|---|---|---|
| `PdfDocumentList.GetAllRecords()` | `server-side` | N/A | Provides rows in the document list. |
| `pdfviewer.load(file, null)` | EJ2 API | N/A | Loads the selected document into the dialog viewer. |

---

## 7. Testing Checklist

- [ ] **View mode** — Manual test:
  - Click “View” for any listed file.
  - Confirm annotations and form fields cannot be edited.

- [ ] **Edit mode** — Manual test:
  - Click “Edit” for any listed file.
  - Confirm annotation toolbar/form designer editing is enabled.

---

## 8. Change History

| Date | Type | Sections Updated | Files Changed | What changed |
|---|---|---|---|---|
| 2026-04-10 | new-spec | §1-§7 | Views/PdfViewer/DocumentList.cshtml | Initial spec for document list dialog + mode switching. |

---

## 9. Technical Details

### Main files:
- Views/PdfViewer/DocumentList.cshtml

### Depends on:
- EJ2 PDF Viewer APIs within the dialog: `dataBind()`, `load(...)`
- Server model: `PdfDocumentList.GetAllRecords()`

### Known issues:
- If the selected `data-file` URL is invalid, `pdfviewer.load(file, null)` will fail and the dialog will show an empty viewer.
