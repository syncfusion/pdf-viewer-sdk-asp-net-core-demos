# Right to Left (RTL) — Spec & Debugging Map

> **Status:** `complete`
> **Last updated:** 2026-04-10
> **Analyzed files:** Views/PdfViewer/RightToLeft.cshtml

---

## 1. Purpose

This sample enables Right-to-Left rendering and localization for the EJ2 PDF Viewer.

It:
- Sets the viewer to RTL mode using `enableRtl=true`.
- Loads Arabic locale strings via `ej.base.L10n.load`.
- Sets annotation author text in `created(args)`.

---

## 2. Key Flags & State

| State | Set by | Meaning |
|---|---|---|
| `enableRtl=true` | Razor `<ejs-pdfviewer>` | Forces RTL layout direction. |
| `locale='ar-AE'` | Razor `<ejs-pdfviewer>` | Uses Arabic localization keys. |
| `annotationSettings.author` | `created(args)` | Default author for newly created annotations. |

---

## 3. How It Should Work (Requirements)

### Requirement: RTL layout and Arabic localization
- **WHEN** the viewer initializes.
- **THEN** it uses RTL layout and the Arabic resource bundle.

### Requirement: Annotation author is set on init
- **WHEN** the viewer triggers the `created` event.
- **THEN** the sample sets `pdfViewer.annotationSettings.author`.

---

## 4. How It Actually Works (Data Flows)

### Flow 1: Viewer instantiation (RTL + locale)
In the Razor view:
- **Entry point:** `<ejs-pdfviewer ...>` initialization.
- **Key configuration (verbatim):**
  - `enableRtl=true`
  - `locale='ar-AE'`

### Flow 2: `created(args)` sets annotation author
- **Entry point:** `function created(args)`
- **EJ2 API call (verbatim):**
  - `pdfViewer.annotationSettings.author = 'مقبول'`

---

## 5. Where to Start Debugging (Entry Points)

| Handler | Start here when… | Inspect |
|---|---|---|
| `created(args)` | Annotations show wrong author | `ej2_instances[0]` and assignment to `annotationSettings.author` |

---

## 6. Public Settings / API

| Setting | Type | Used in view | Effect |
|---|---|---|---|
| `enableRtl` | boolean | `enableRtl=true` | RTL UI direction. |
| `locale` | string | `locale='ar-AE'` | Localization selection. |
| `ej.base.L10n.load` | localization | `ej.base.L10n.load({ 'ar-AE': { ... }})` | Provides translated UI strings. |

---

## 7. Testing Checklist

- [ ] Verify the PDF viewer UI direction is RTL.
- [ ] Verify UI labels are Arabic (e.g., Open/Download/Print).
- [ ] Create an annotation and confirm author displays as the configured Arabic string.

---

## 8. Change History

| Date | Type | Sections Updated | Files Changed | What changed |
|---|---|---|---|---|
| 2026-04-10 | new-spec | §1-§7 | Views/PdfViewer/RightToLeft.cshtml | Initial spec for RTL + localization setup. |

---

## 9. Technical Details

### Main files:
- Views/PdfViewer/RightToLeft.cshtml

### Depends on:
- `created` event of `ejs-pdfviewer`
- EJ2 localization: `ej.base.L10n.load`

### Known constraints:
- If locale resources are not loaded before viewer UI renders, UI text may fall back to defaults.
