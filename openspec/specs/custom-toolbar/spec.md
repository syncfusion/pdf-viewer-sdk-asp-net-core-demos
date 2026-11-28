# Custom Toolbar — Spec & Debugging Map

> **Status:** `complete`
> **Last updated:** 2026-04-10
> **Analyzed files:** Views/PdfViewer/CustomToolbar.cshtml

---

## 1. Purpose

This module demonstrates building a custom toolbar and wiring it to EJ2 PDF Viewer capabilities using client-side JavaScript. It is responsible for:
- Rendering a custom `ejs-toolbar` UI (open, save/download, navigation, selection/pan, annotation/form-field editing, search, print).
- Loading a user-selected PDF into the viewer.
- Switching viewer tools (interaction mode and annotation/form designer states) based on toolbar/menu actions.

---

## 2. Key Flags & State

| Flag / State | Type | Set by | Cleared by | What it means |
|---|---|---|---|---|
| `currentPageBox` | `HTMLInputElement` | `created(args)` | N/A | Input for current page number used for navigation. |
| `filename` | `string` | `readFile(evt)` | N/A | Loaded document name; assigned to viewer filenames. |
| `isInkEnabled` | `boolean` | `inkAnnotation()` / `disableInkAnnotation()` | N/A | Tracks whether annotation mode is currently “Ink”. |
| `searchActive` | `boolean` | `initiateTextSearch()` / `checkSearchActive()` / `inputChange()` | N/A | Controls clearing text search occurrences when clicking outside. |
| `matchCase` | `boolean` | `checkBoxChanged(event)` | N/A | Search match-case toggle. |
| `searchText` / `prevMatchCase` | `string|boolean` | `initiateTextSearch()` | N/A | Used to avoid re-running the same search when nothing changed. |

---

## 3. How It Should Work (Requirements)

### Requirement: Load a user-selected PDF and wire toolbar actions

#### Scenario: User clicks Open
- **GIVEN** The custom toolbar is visible.
- **WHEN** the user clicks the Open item which calls `openFile()`.
- **THEN** file input is opened and on selection `readFile(evt)` sets `obj.documentPath`, `obj.fileName`, `obj.downloadFileName`, and updates the page counter.

### Requirement: Navigation/search/annotation/form-field tool switching

#### Scenario: User clicks navigation buttons
- **WHEN** user clicks Previous/Next (`previousClicked()` / `nextClicked()`).
- **THEN** the viewer navigates using `pdfViewer.navigation.goToPreviousPage()` and `pdfViewer.navigation.goToNextPage()`.

#### Scenario: User uses search toolbar
- **WHEN** user enters text and triggers `initiateTextSearch()`.
- **THEN** the sample uses `pdfViewer.textSearch.searchText(searchText, matchCase)` and navigates between occurrences using `pdfViewer.textSearchModule.searchNext()` / `searchPrevious()`.

---

## 4. How It Actually Works (Data Flows)

### Flow 1: PDF selection and viewer initialization

`openFile() → readFile(evt) → pdfviewer.documentPath = uploadedFileUrl → pdfviewer.fileName/downloadFileName = filename → update pageCount text`

- **Entry points:** `openFile()`, `readFile(evt)`
- **EJ2 API calls (verbatim):**
  - `obj.documentPath = uploadedFileUrl`
  - `obj.fileName = filename`
  - `obj.downloadFileName = filename`

### Flow 2: Page navigation

`previousClicked() / nextClicked() → pdfViewer.navigation.goToPreviousPage()/goToNextPage()`

- **EJ2 API calls (verbatim):**
  - `pdfViewer.navigation.goToPreviousPage()`
  - `pdfViewer.navigation.goToNextPage()`
  - `pdfViewer.navigation.goToPage(currentPageNumber)` (Enter in page input)

### Flow 3: Tool switching for interaction and editing

- **Text selection:** `textSelection()` sets `pdfViewer.interactionMode = 'TextSelection'` and `pdfViewer.enableTextSelection = true` while hiding other toolbars.
- **Pan mode:** `panMode()` sets `pdfViewer.interactionMode = 'Pan'` and `pdfViewer.enablePanMode = true` while hiding other toolbars.
- **Edit annotation toolbar:** `openEditAnnotation()` toggles display and ensures form designer/search toolbars are hidden and `pdfViewer.designerMode` is set to false when form toolbar is visible.
- **Form field designer toggle:** `addEditFormFields()` toggles `formFieldToolbarElement.style.display` and sets `pdfViewer.designerMode = true/false`.

- **EJ2 API calls (verbatim):**
  - `pdfViewer.interactionMode = 'TextSelection'`
  - `pdfViewer.enableTextSelection = true`
  - `pdfViewer.interactionMode = 'Pan'`
  - `pdfViewer.enablePanMode = true`
  - `pdfViewer.formDesignerModule.setFormFieldMode('Textbox'|'Password'|'CheckBox'|'RadioButton'|'DropDown'|'ListBox'|'SignatureField'|'InitialField')`

### Flow 4: Annotation modes via stamps/menus

`selectTool(args) → viewer.annotation.setAnnotationMode(...)` for stamp/signature stamp types.

- **Entry point:** `selectTool(args)`
- **EJ2 API calls (verbatim):**
  - `viewer.annotation.setAnnotationMode("Stamp", "Revised"|'Reviewed'|...)`
  - `viewer.annotation.setAnnotationMode("Stamp", undefined, "Witness"|"InitialHere"|"SignHere"|...)`
  - `viewer.annotation.setAnnotationMode("Stamp", undefined, undefined, "Approved"|...)`

### Flow 5: Search and search UI updates

`searchClickHandler() → initiateTextSearch() → viewer.textSearch.searchText(...) → previousTextSearch()/nextTextSearch()`

- **EJ2 API calls (verbatim):**
  - `pdfViewer.textSearch.cancelTextSearch()`
  - `pdfViewer.textSearch.searchText(searchText, matchCase)`
  - `pdfViewer.textSearchModule.searchPrevious()`
  - `pdfViewer.textSearchModule.searchNext()`

---

## 5. Where to Start Debugging (Entry Points)

| Method | File | Start here when… | What it takes | What it does |
|---|---|---|---|---|
| `readFile(evt)` | Views/PdfViewer/CustomToolbar.cshtml | Open loads file but viewer remains blank | `evt.target.files[0]` | Sets `documentPath` and filename fields. |
| `initiateTextSearch()` | Views/PdfViewer/CustomToolbar.cshtml | Search returns no results or toggling breaks | search input text | Cancels previous search and calls `textSearch.searchText(...)`. |
| `addEditFormFields()` | Views/PdfViewer/CustomToolbar.cshtml | Form field designer doesn’t activate/deactivate | toolbar click | Toggles `pdfViewer.designerMode` and toolbar visibility. |

---

## 6. Public Settings / API

| Property | Type | Default | What it controls |
|---|---|---|---|
| `ejs-pdfviewer enableToolbar/enableAnnotationToolbar/enableNavigationToolbar` | `boolean` | `false` | Viewer UI is disabled because toolbar is custom. |
| `ejs-pdfviewer.enableCommentPanel` | `boolean` | N/A | Search/toolbar logic relies on these states; annotation tools set modes. |

---

## 7. Testing Checklist

- [ ] **Open + navigation** — Manual test:
  - Click Open and load a PDF.
  - Click Previous/Next and verify page changes.

- [ ] **Search** — Manual test:
  - Use the search input and click the search icon.
  - Verify next/previous occurrences work.

- [ ] **Annotation/form-field mode switching** — Manual test:
  - Open edit annotation.
  - Toggle form fields designer.
  - Confirm toolbars hide/show correctly and that `pdfViewer.designerMode` changes.

---

## 8. Change History

| Date | Type | Sections Updated | Files Changed | What changed |
|---|---|---|---|---|
| 2026-04-10 | new-spec | §1-§7 | Views/PdfViewer/CustomToolbar.cshtml | Initial spec for custom toolbar wiring. |

---

## 9. Technical Details

### Main files:
- Views/PdfViewer/CustomToolbar.cshtml

### Depends on:
- EJ2 PDF Viewer APIs: `navigation.goToPreviousPage()`, `textSearch.searchText()`, `formDesignerModule.setFormFieldMode()`, `annotation.setAnnotationMode()`.

### Known issues:
- If the DOM element IDs used in toolbar handlers (`currentPage`, `textSearchToolbar`, `formFieldToolbar`, `editAnnotationToolbar`) are renamed, tool switching may fail.
