# Custom Context Menu — Spec & Debugging Map

> **Status:** `complete`
> **Last updated:** 2026-04-10
> **Analyzed files:** Views/PdfViewer/CustomContextMenu.cshtml

---

## 1. Purpose

This module demonstrates customizing the PDF Viewer context menu.

It: 
- Hides the default context menu options (optional) and adds custom menu items.
- Conditionally shows/hides custom items in `customContextMenuBeforeOpen` based on current selection (text, annotations, form fields).
- Executes selected context-menu actions through `customContextMenuSelect`.

---

## 2. Key Flags & State

| State | Set by | Used by | Meaning |
|---|---|---|---|
| `menuItems` | module scope | `documentLoaded()`, `contextmenuHelper()` | Custom menu definitions with `id` values. |
| `isInitialRender` | module scope | `documentLoaded(arg)` | Prevents re-adding custom menu multiple times. |
| `enable.checked` | UI checkbox | `contextmenuHelper(args)` | Whether to hide default context menu. |
| `position.checked` | UI checkbox | `contextmenuHelper(args)` | Adds custom options at bottom vs top. |

---

## 3. How It Should Work (Requirements)

### Requirement: Add custom menu items once
- **WHEN** the viewer document is first loaded.
- **THEN** it adds custom items via `pdfviewer.addCustomMenu(menuItems, false, false)`.

### Requirement: Conditionally show menu items on context menu open
- **WHEN** the user opens context menu on a page/selection.
- **THEN** `customContextMenuBeforeOpen(args)` iterates `args.ids` and toggles `style.display` so:
  - Search item shows only for valid text selection.
  - Lock/Unlock show only for selected annotations and only when signature-related annotations are selected (special-case).
  - Read-only items show only when form fields are selected.

### Requirement: Execute menu action
- **WHEN** user selects a context-menu item.
- **THEN** `customContextMenuSelect(args)` switches on `args.id` and calls:
  - Google search for selected text.
  - Lock/unlock annotation editing.
  - Toggle form field read-only mode.

---

## 4. How It Actually Works (Data Flows)

### Flow A: Document load → add custom menu
`documentLoaded(arg)`

- **Entry point:** `documentLoaded(arg)`
- **EJ2 API calls (verbatim):**
  - `pdfviewer.addCustomMenu(menuItems, false, false)`

### Flow B: Context menu open → decide which items to show
`customContextMenuBeforeOpen(args)`

- **Entry point:** `customContextMenuBeforeOpen(args)`
- **Inputs:** `args.ids` (IDs of menu items being opened)
- **Selection sources (verbatim):**
  - `pdfviewer.textSelectionModule.selectionRangeArray`
  - `pdfviewer.selectedItems.annotations`
  - `pdfviewer.selectedItems.formFields`

### Flow C: Context menu select → execute action
`customContextMenuSelect(args)` → `lockAnnotations()` / `unlockAnnotations()` / `setReadOnlyTrue()` / `setReadOnlyFalse()`

- **Entry point:** `customContextMenuSelect(args)`
- **EJ2 API calls (verbatim):**
  - `pdfviewer.annotationCollection[i].annotationSettings.isLock = true/false`
  - `pdfviewer.annotationCollection[i].isCommentLock = true/false`
  - `pdfviewer.annotation.editAnnotation(pdfviewer.annotationCollection[i])`
  - `pdfviewer.formDesignerModule.updateFormField(selectedFormField, { isReadOnly: true/false })`

### Flow D: UI checkboxes update menu placement/hide defaults
`contextmenuHelper(args)`

- **Entry point:** `contextmenuHelper(args)`
- **EJ2 API calls (verbatim):**
  - `pdfviewer.addCustomMenu(menuItems, enable.checked, position.checked)`

---

## 5. Where to Start Debugging (Entry Points)

| Handler | Start here when… | Inspect… |
|---|---|---|
| `documentLoaded(arg)` | No custom menu items appear | `isInitialRender` and viewer instance `document.getElementById('pdfviewer').ej2_instances[0]` |
| `customContextMenuBeforeOpen(args)` | Items appear/disappear incorrectly | `args.ids` and selection objects: `pdfviewer.selectedItems.annotations/formFields` |
| `customContextMenuSelect(args)` | Clicking a menu item does nothing | `args.id` switch matches `menuItems[].id` |
| `lockAnnotations(args)` / `unlockAnnotations(args)` | Lock state doesn’t change | annotation matching by `uniqueKey` and `pdfviewer.annotation.editAnnotation(...)` |
| `setReadOnlyTrue(args)` / `setReadOnlyFalse(args)` | Read-only toggle doesn’t apply | `pdfviewer.formDesignerModule.updateFormField(...)` |

---

## 6. Public Settings / API

| Control | Type | Default | Affects |
|---|---|---|---|
| Hide Default Context Menu | checkbox | `false` | `contextmenuHelper()` passes `enable.checked` into `pdfviewer.addCustomMenu(...)`. |
| Add Custom option at bottom | checkbox | `false` | `contextmenuHelper()` passes `position.checked` into `pdfviewer.addCustomMenu(...)`. |

---

## 7. Testing Checklist

- [ ] **Add custom menu**
  - Load any PDF.
  - Right-click and verify custom items exist.

- [ ] **Search item**
  - Select text, right-click.
  - Click “Search In Google” and verify a new tab opens with Google query.

- [ ] **Lock/Unlock annotation**
  - Create/select an annotation.
  - Right-click → Lock Annotation; verify it becomes locked.
  - Right-click → Unlock Annotation; verify unlocked.

- [ ] **Read-only form fields**
  - Select a form field.
  - Right-click → Lock Form Fields / Unlock Form Fields.

- [ ] **Checkbox behavior**
  - Toggle the two checkboxes and verify context menu changes accordingly.

---

## 8. Change History

| Date | Type | Sections Updated | Files Changed | What changed |
|---|---|---|---|---|
| 2026-04-10 | new-spec | §1-§7 | Views/PdfViewer/CustomContextMenu.cshtml | Initial spec for custom context menu wiring. |

---

## 9. Technical Details

### Main files:
- Views/PdfViewer/CustomContextMenu.cshtml

### Depends on:
- EJ2 PDF Viewer context-menu events:
  - `customContextMenuBeforeOpen`
  - `customContextMenuSelect`
- EJ2 PDF Viewer APIs (as used here):
  - `addCustomMenu(menuItems, ...)`
  - `annotation.editAnnotation(...)`
  - `formDesignerModule.updateFormField(...)`

### Notes:
- Signature-related annotations are excluded from being shown for lock/unlock in `customContextMenuBeforeOpen` via `shapeAnnotationType` checks.
