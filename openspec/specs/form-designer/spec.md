# Form Designer — Spec & Debugging Map

> **Status:** `complete`
> **Last updated:** 2026-04-10
> **Analyzed files:** Views/PdfViewer/FormDesigner.cshtml

---

## 1. Purpose

This module demonstrates the PDF Viewer form designer mode and pre-populates a form with supported field types.

It:
- Adds multiple form fields on `documentLoaded` for `form-designer.pdf`.
- Reuses the same required-field validation approach as the Form Filling sample.

---

## 2. Key Flags & State

| State | Set by | Used by | Meaning |
|---|---|---|---|
| `arg.documentName === 'form-designer.pdf'` | `documentLoaded(arg)` | conditional field injection | Ensures fields are added only for the intended PDF. |
| Required-field evaluation | `validateFormFields(args)` | notification message | Determines missing required fields by field type. |

---

## 3. How It Should Work (Requirements)

### Requirement: Pre-populate fields on load
- **WHEN** `documentLoaded(arg)` fires.
- **THEN** if `arg.documentName === 'form-designer.pdf'`, add fields via `viewer.formDesignerModule.addFormField(...)`.

### Requirement: Validate required fields
- **WHEN** `validateFormFields` event fires.
- **THEN** show a notification listing required fields missing.

---

## 4. How It Actually Works (Data Flows)

### Flow 1: Viewer instantiation triggers callbacks
- **Entry points:**
  - `documentLoaded(arg)`
  - `validateFormFields(args)`
- **EJ2 event hookup (verbatim):**
  - `<ejs-pdfviewer ... documentLoad="documentLoaded" validateFormFields="validateFormFields" enableFormFieldsValidation="true" ...>`

### Flow 2: `documentLoaded(arg)` adds form fields
- **Entry point:** `documentLoaded(arg)`
- **EJ2 API calls (verbatim):**
  - `viewer.formDesignerModule.addFormField("Textbox", { name: "First Name", bounds: { X: 146, Y: 229, Width: 150, Height: 24 } });`
  - `viewer.formDesignerModule.addFormField("RadioButton", { bounds: { ... }, name: "Gender", isSelected: false });`
  - `viewer.formDesignerModule.addFormField("InitialField", { name: "Agree", bounds: { ... } });`
  - `viewer.formDesignerModule.addFormField("CheckBox", { name: "Text Message", bounds: { ... }, isChecked: false });`
  - `viewer.formDesignerModule.addFormField("SignatureField", { name: "Sign", bounds: { ... } });`

### Flow 3: `validateFormFields(args)` performs required-field checks
- **Entry point:** `validateFormFields(args)`
- **EJ2 API calls (verbatim):**
  - `viewer.formFieldCollections`
  - `viewer.showNotificationPopup(errorMessage)`

---

## 5. Where to Start Debugging (Entry Points)

| Handler | Start here when… | Inspect |
|---|---|---|
| `documentLoaded(arg)` | Fields not appearing | `arg.documentName` match and `viewer.formDesignerModule.addFormField(...)` execution |
| `validateFormFields(args)` | Validation message incorrect | Field properties: `isRequired`, `type`, `isChecked`, `isSelected`, `value` |

---

## 6. Public Settings / API

| Setting | Type | Value in view | Effect |
|---|---|---|---|
| `documentLoad` | event | `documentLoaded` | triggers pre-population |
| `enableFormFieldsValidation` | boolean | `true` | enables validation |
| `showNotificationDialog` | boolean | `false` | uses `showNotificationPopup` |

---

## 7. Testing Checklist

- [ ] Open the sample.
- [ ] Verify expected fields appear for `form-designer.pdf`.
- [ ] Leave required fields empty.
- [ ] Trigger the submit action and verify notification lists missing required fields.

---

## 8. Change History

| Date | Type | Sections Updated | Files Changed | What changed |
|---|---|---|---|---|
| 2026-04-10 | new-spec | §1-§7 | Views/PdfViewer/FormDesigner.cshtml | Initial spec for form designer injection + validation. |

---

## 9. Technical Details

### Depends on:
- EJ2 PDF Viewer events:
  - `documentLoad`
  - `validateFormFields`

### Depends on EJ2 PDF Viewer APIs used here:
- `formDesignerModule.addFormField(...)`
- `formFieldCollections`
- `showNotificationPopup(...)`
