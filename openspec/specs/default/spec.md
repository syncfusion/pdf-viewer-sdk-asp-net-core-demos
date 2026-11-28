# Default Functionalities — Spec & Debugging Map

> **Status:** `complete`
> **Last updated:** 2026-04-10
> **Analyzed files:** Controllers/PdfViewer/DefaultController.cs, Views/PdfViewer/Default.cshtml

---

## 1. Purpose

This module demonstrates the core PDF viewing and built-in interactions of the EJ2 PDF Viewer sample browser (rendering, navigation, toolbar features, text selection, and text search). It is responsible for instantiating `ejs-pdfviewer` with a CDN-based `documentPath` and library `resourceUrl`. It is not responsible for adding custom annotations or server-side endpoints for this sample.

---

## 2. Key Flags & State

| Flag / State | Type | Set by | Cleared by | What it means |
|---|---|---|---|---|
| `documentPath` | `string` | Razor attribute `documentPath="..."` | `N/A` | Determines which PDF is displayed. |
| `resourceUrl` | `string` | Razor attribute `resourceUrl="..."` | `N/A` | Determines where PDF Viewer library assets are loaded from. |

---

## 3. How It Should Work (Requirements)

### Requirement: Load and display the sample PDF with default viewer features

When users open the Default sample route, the viewer should render the PDF and show the built-in toolbar and navigation capabilities.

#### Scenario: User navigates to the Default sample
- **GIVEN** The server route returns the Default Razor view.
- **WHEN** The view instantiates `<ejs-pdfviewer ...>`.
- **THEN** The PDF at `documentPath` is rendered using the EJ2 PDF Viewer library from `resourceUrl`.

---

## 4. How It Actually Works (Data Flows)

### Flow 1: Viewer renders the CDN document on page load

`User opens sample route → Default() (Controllers/PdfViewer/DefaultController.cs) → returns View() → ejs-pdfviewer instantiates and loads documentPath (Views/PdfViewer/Default.cshtml) → PDF is rendered`

- **Entry point:** Controller action `Default()` and Razor view `<ejs-pdfviewer id="pdfviewer" ... documentPath="..." resourceUrl="...">`
- **Important flags:** `documentPath`, `resourceUrl`
- **Special notes:** This view does not wire any explicit client-side event handlers (no `documentLoad` callback defined).

---

## 5. Where to Start Debugging (Entry Points)

| Method | File | Start here when… | What it takes | What it does |
|---|---|---|---|---|
| `Default()` | Controllers/PdfViewer/DefaultController.cs | The Default page is blank or fails to load | none | Returns the Default Razor view. |

---

## 6. Public Settings / API

| Property | Type | Default | What it controls |
|---|---|---|---|
| `documentPath` | `string` | `'https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf'` | The document URL shown in the viewer |
| `resourceUrl` | `string` | `'https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib'` | CDNs asset base URL used by the viewer |
| `id` | `string` | `'pdfviewer'` | DOM id for the EJ2 instance |

---

## 7. Testing Checklist

- [ ] **Renders PDF from CDN** — Manual test: steps to verify...
  - Open the sample browser route for Default Functionalities.
  - Verify the PDF page content renders without errors.
  - Verify toolbar and navigation UI are visible.

---

## 8. Change History

| Date | Type | Sections Updated | Files Changed | What changed |
|---|---|---|---|---|
| 2026-04-10 | new-spec | §1-§7 | Views/PdfViewer/Default.cshtml, Controllers/PdfViewer/DefaultController.cs | Initial spec for Default sample viewer instantiation. |

---

## 9. Technical Details

### Main files:
- Views/PdfViewer/Default.cshtml
- Controllers/PdfViewer/DefaultController.cs

### Depends on:
- EJ2 PDF Viewer assets loaded from `resourceUrl`

### Known issues:
- CDN outages can prevent document rendering.

### Environment notes:
- **Standalone mode:** No server `serviceUrl` is configured; relies on CDN `documentPath` only.
