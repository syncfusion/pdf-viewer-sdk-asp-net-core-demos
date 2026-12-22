# Form Filling — Spec & Debugging Map

> **Status:** `complete`
> **Last updated:** 2026-04-10
> **Analyzed files:** Views/PdfViewer/FormFilling.cshtml

---

## 1. Purpose

This module demonstrates PDF Viewer form-filling with client-side required-field validation.

It uses EJ2 `validateFormFields` + `enableFormFieldsValidation=true` to ensure required fields are filled before submission.

---

## 2. Key Flags & State

| State | Set by | Used by | Meaning |
|---|---|---|---|
| `forms = viewer.formFieldCollections` | `validateFormFields(args)` | validation logic | List of form fields with metadata like `isRequired`, `type`, `isChecked`, etc. |
| `errorMessage` | `validateFormFields(args)` | `viewer.showNotificationPopup(errorMessage)` | Assembles missing required field names. |
| `flag` / `radioGroupName` | `validateFormFields(args)` | Radio-button handling | Ensures at least one radio in the group is selected. |

---

## 3. How It Should Work (Requirements)

### Requirement: Required fields validation
- **WHEN** `validateFormFields` event fires.
- **THEN** the handler:
  - collects all `forms[i].isRequired==true` fields
  - checks type-specific missing conditions:
    - Checkbox: missing when `isChecked==false`
    - RadioButton: missing when none selected in the group
    - Other fields: missing when `value==""`
  - shows a notification if any required fields are missing.

---

## 4. How It Actually Works (Data Flows)

### Flow: Viewer submission → validateFormFields(args)
- **Entry point:** `validateFormFields(args)`
- **EJ2 event hookup (verbatim):**
  - `<ejs-pdfviewer ... validateFormFields="validateFormFields" enableFormFieldsValidation="true" ...>`
- **EJ2 API calls (verbatim):**
  - `var viewer = document.getElementById('pdfviewer').ej2_instances[0];`
  - `viewer.formFieldCollections`
  - `viewer.showNotificationPopup(errorMessage)`

---

## 5. Where to Start Debugging (Entry Points)

| Handler | Start here when… | Inspect… |
|---|---|---|
| `validateFormFields(args)` | Notification shows wrong missing fields | `forms[i].type`, `forms[i].isRequired`, `forms[i].isChecked`, `forms[i].isSelected`, `forms[i].value` |

---

## 6. Public Settings / API

| Setting | Type | Value in view | Effect |
|---|---|---|---|
| `validateFormFields` | event callback | `"validateFormFields"` | Invokes custom validation. |
| `enableFormFieldsValidation` | boolean | `true` | Enables validation flow. |
| `showNotificationDialog` | boolean | `false` | Uses popup via `showNotificationPopup`. |

---

## 7. Testing Checklist

- [ ] Load the sample PDF.
- [ ] Leave at least one required field empty.
- [ ] Trigger form submit/submit action (per viewer UI flow).
- [ ] Verify the popup lists missing required fields.
- [ ] Fill missing fields and re-trigger; verify validation passes.

---

## 8. Change History

| Date | Type | Sections Updated | Files Changed | What changed |
|---|---|---|---|---|
| 2026-04-10 | new-spec | §1-§7 | Views/PdfViewer/FormFilling.cshtml | Initial spec for form filling validation. |

---

## 9. Technical Details

### Main files:
- Views/PdfViewer/FormFilling.cshtml

### Depends on EJ2 PDF Viewer APIs:
- `formFieldCollections`
- `showNotificationPopup(message)`

### Notes:
- Radio-button validation relies on a group-level check using `radioGroupName` and `flag` (first selected ends the “missing” state). |
