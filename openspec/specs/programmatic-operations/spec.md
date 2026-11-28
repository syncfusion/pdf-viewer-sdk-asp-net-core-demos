# Programmatic Operations — Spec & Debugging Map

> **Status:** `complete`
> **Last updated:** 2026-04-10
> **Analyzed files:** Views/PdfViewer/ProgrammaticOperations.cshtml, Controllers/PdfViewer/ProgrammaticOperationsController.cs

---

## 1. Purpose

This module demonstrates how to programmatically add, select, edit, and update PDF Viewer annotations from client-side code. It uses EJ2 PDF Viewer annotation APIs to inject sample annotations on load and then let the user modify those annotations through a property panel.

It is NOT responsible for server-side persistence of annotations.

---

## 2. Key Flags & State

| Flag / State | Type | Set by | Cleared by | What it means |
|---|---|---|---|---|
| `viewer` | `object` | `documentLoaded(e)` / various handlers | `N/A` | Cached EJ2 PDF Viewer instance (`document.getElementById('pdfviewer').ej2_instances[0]`). |
| `selectedAnnotation` | `object` | `onAnnotationSelected`, `onAnnotationResized`, `onAnnotationMoved`, `onAnnotationUnselected`, `updateProperties()` | `onAnnotationUnselected()` | Holds the current annotation’s editable properties and derived `annotationType`. |
| `currentUpdateAnnotationId` | `string` | `onAnnotationSelected(...)`, `onAnnotationResized(...)`, `onAnnotationMoved(...)` | `onAnnotationUnselected()` | AnnotationId used to edit via `viewer.annotation.editAnnotation(...)`. |
| `updateButton.disabled` | `boolean` | `onAnnotationSelected()` / `onPropertiesValueChange()` | `onAnnotationUnselected()` | Controls whether update is allowed based on selection and edits. |
| `addbutton.disabled` | `boolean` | `onAnnotationSelected()` / `onAnnotationUnselected()` | `onAnnotationUnselected()` | Prevents adding new annotations while one is selected for update. |
| `currentCommentsList` | `Array<string>` | `onStampValueChange(event)` | `onStampValueChange` default branch | Populates the stamp comment dropdown for stamp types. |
| `stampTypeListObj` / `stampCommentListObj` | EJ2 instances | `updateProperties()` / `onStampValueChange()` | `N/A` | Sync UI controls to `selectedAnnotation` state. |

---

## 3. How It Should Work (Requirements)

### Requirement: Inject demo annotations on initial document load

#### Scenario: `documentLoaded(e)` injects annotations for annotations-v3.pdf
- **GIVEN** The PDF Viewer is configured with `documentLoad="documentLoaded"`.
- **WHEN** EJ2 fires `documentLoaded(e)`.
- **THEN** when `e.documentName === 'annotations-v3.pdf'`, the page injects multiple annotations via `viewer.annotation.addAnnotation(...)`.

### Requirement: Selecting an annotation populates the property panel

#### Scenario: Annotation selection updates `selectedAnnotation` and UI
- **GIVEN** An annotation exists on the document.
- **WHEN** the user clicks an annotation (`annotationSelect`).
- **THEN** the sample sets `selectedAnnotation.annotationSelected = true`, computes derived `annotationType` in `updateProperties(...)`, and updates property UI controls.

### Requirement: Add and update annotations

#### Scenario: Add Annotation creates a new annotation using the current property panel values
- **GIVEN** No annotation is selected for editing.
- **WHEN** the user clicks “Add Annotation”.
- **THEN** the sample calls `viewer.annotation.addAnnotation(selectedAnnotation.annotationType, currentAnnotationSettings)` (or the required variant for Line/Polygon/Ink/Stamp) and updates comment/stamp UI state.

#### Scenario: Update button edits the currently selected annotation
- **GIVEN** The user selected an annotation and changed one or more properties.
- **WHEN** the user clicks “Update Annotation”.
- **THEN** it calls `viewer.annotation.editAnnotation(updatedValues)` where `updatedValues` comes from `annotationUpdate(annotationToUpdate)`.

---

## 4. How It Actually Works (Data Flows)

### Flow 1: Initial load → inject demo annotations

`documentLoaded(e) → if (e.documentName === 'annotations-v3.pdf') → viewer.annotation.addAnnotation(...) → page renders annotations`

- **Entry point:** `documentLoaded(e)` in Views/PdfViewer/ProgrammaticOperations.cshtml
- **Important EJ2 calls:** `viewer.annotation.addAnnotation(...)`

### Flow 2: Annotation select → populate property panel

`annotationSelect (annotationSelect event) → onAnnotationSelected(...) → getAnnotationById(currentUpdateAnnotationId) → updateProperties(currentAnnotation) → updateProperties writes selectedAnnotation fields and toggles control state`

- **Entry point:** `onAnnotationSelected(annotationSelectEventArgs)`
- **Important flags:** `selectedAnnotation.annotationSelected`, `currentUpdateAnnotationId`

### Flow 3: Annotation resize/move → recompute selection bounds

`annotationResize/annotationMove events → onAnnotationResized(...) / onAnnotationMoved(...) → currentAnnotation.bounds updated → updateProperties(currentAnnotation)`

### Flow 4: Add Annotation → addAnnotation with mapped settings

`Add Annotation button click → build annotationSettings() from selectedAnnotation → viewer.annotation.addAnnotation(...) → updateAnnotationComments(newlyAddedAnnotation)`

- **Entry point:** `addbutton.element.onclick = function () { ... }`
- **Special notes:**
  - Lines/Arrows set `selectedAnnotation.vertexPoints` before calling `addAnnotation`.
  - Polygons/Area/Volume seed `selectedAnnotation.vertexPoints` when empty.
  - Stamps resolve dynamic/signhere/standard-business stamp payloads (customStamps) and call `viewer.annotation.addAnnotation("Stamp", ...)`.

### Flow 5: Update Annotation → editAnnotation

`Update Annotation button click → updateChangesAnnotation() → getAnnotationById(currentUpdateAnnotationId) → annotationUpdate(annotationToUpdate) → viewer.annotation.editAnnotation(updatedValues)`

- **Entry point:** `updateChangesAnnotation()`

---

## 5. Where to Start Debugging (Entry Points)

| Method | File | Start here when… | What it takes | What it does |
|---|---|---|---|---|
| `documentLoaded(e)` | Views/PdfViewer/ProgrammaticOperations.cshtml | Initial annotations are missing | `e.documentName` | Calls `viewer.annotation.addAnnotation(...)` for supported types. |
| `onAnnotationSelected(annotationSelectEventArgs)` | Views/PdfViewer/ProgrammaticOperations.cshtml | Selecting doesn’t update the property panel | `annotationId` | Sets `selectedAnnotation.annotationSelected`, fetches annotation, calls `updateProperties(...)`. |
| `updateProperties(currentAnnotation)` | Views/PdfViewer/ProgrammaticOperations.cshtml | Wrong property values/type appear after selection | `currentAnnotation` | Maps EJ2 annotation fields into `selectedAnnotation` and derived `annotationType`. |
| `updateChangesAnnotation()` | Views/PdfViewer/ProgrammaticOperations.cshtml | Update button doesn’t change annotations | `currentUpdateAnnotationId` | Calls `viewer.annotation.editAnnotation(...)`. |
| `addbutton.element.onclick` | Views/PdfViewer/ProgrammaticOperations.cshtml | Add Annotation creates the wrong shape/settings | `selectedAnnotation.annotationType` + UI control values | Builds `annotationSettings()` and calls `viewer.annotation.addAnnotation(...)`. |

---

## 6. Public Settings / API

| Property | Type | Default | What it controls |
|---|---|---|---|
| `documentLoad` | `string` | `'documentLoaded'` | Triggers the initial annotation injection. |
| `annotationSelect` | `string` | `'onAnnotationSelected'` | Updates selection state and property panel. |
| `annotationRemove` | `string` | `'onAnnotationUnselected'` | Resets UI when selection is cleared. |
| `viewer.annotation.addAnnotation` | API | N/A | Adds new annotation instances based on mapped settings. |
| `viewer.annotation.editAnnotation` | API | N/A | Updates the currently selected annotation’s properties. |

---

## 7. Testing Checklist

- [ ] **Annotations injected on load** — Manual test: open sample; confirm highlight/underline/etc, shapes, stamps, ink, sticky notes appear.
- [ ] **Property panel sync** — Manual test: click each annotation type and verify property controls match that annotation.
- [ ] **Add Annotation** — Manual test: adjust property controls and click “Add Annotation”; confirm the new annotation appears with expected bounds/type.
- [ ] **Update Annotation** — Manual test: select an existing annotation, change properties, click “Update Annotation”; confirm the annotation updates.

---

## 8. Change History

| Date | Type | Sections Updated | Files Changed | What changed |
|---|---|---|---|---|
| 2026-04-10 | new-spec | §1-§7, §9 | Views/PdfViewer/ProgrammaticOperations.cshtml, Controllers/PdfViewer/ProgrammaticOperationsController.cs | Initial spec for client-side annotation injection + add/edit/update flows. |

---

## 9. Technical Details

### Main files:
- Views/PdfViewer/ProgrammaticOperations.cshtml
- Controllers/PdfViewer/ProgrammaticOperationsController.cs

### Depends on:
- EJ2 PDF Viewer `annotation` module APIs: `addAnnotation(...)`, `editAnnotation(...)`

### Known issues:
- Large base64 custom stamp payloads can increase page load time.

### Environment notes:
- **Standalone mode:** Uses CDN `documentPath` only; no server persistence for annotation changes.
