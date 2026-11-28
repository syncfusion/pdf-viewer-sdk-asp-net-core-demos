# Code Studio Instructions (EJ2 PDF Viewer ASP.NET Core Samples)

## Non‑Negotiable Project Rules

- **Strict refactor policy:** refactor only newly added code for the current fix/feature; don’t “clean up” legacy.
- **Minimal diffs:** keep changes small, localized, and directly tied to the request.
- **No formatting sweeps:** avoid large formatting/renaming unless explicitly requested.
- **Preserve public behavior:** don’t change exported APIs/behavior unless required and documented.

## Repo Workflow (Quickstart)

From the repository root:

```bash
dotnet run --project EJ2CoreSampleBrowser_NET8.csproj
```

Demo URL (sample browser): http://localhost:61596/pdfviewer/default#/tailwind3

## How to Work (Agent Expectations)

- **Route changes by code (no docs assumed):**
  - In this ASP.NET Core sample browser, UI routes are driven by MVC controllers in Controllers/PdfViewer and Razor views in Views/PdfViewer.
  - Theme selection is driven by the hash portion after /pdfviewer/default (e.g., #/tailwind3).
- Prefer the smallest viable fix (single insertion point; minimal blast radius).
- When changing behavior, include a brief validation checklist (manual demo steps).
- Environment checks:
  - Standalone: verify PDF assets load (documentPath) and any WASM/CORS requirements if applicable.
  - Server-side: verify serviceUrl/service endpoints, reachability, CORS, and response behavior.

## Product Detail

This repo is the Essential JS 2 ASP.NET Core Sample Browser with feature-wise demos for Syncfusion UI components. The PDF Viewer portion is served via Controllers/PdfViewer with UI rendered by Views/PdfViewer, with theme selection controlled by the hash after /pdfviewer/default.

Key folders:
- Controllers/PdfViewer/: MVC controllers for each sample (default, annotations, signatures, forms, etc.).
- Views/PdfViewer/: Razor views for each sample UI.
- wwwroot/PdfViewer/: client scripts and static assets used by the viewer pages.
- styles/: theme and styling assets.

## Contribution Guide (What to update)

When adding or changing a PDF Viewer sample:
1. Update/implement the sample under Controllers/PdfViewer/ and Views/PdfViewer/ (and any related assets under wwwroot/PdfViewer/).
2. Ensure the controller action routes to the correct Razor view.
3. If you add/modify viewer endpoints, confirm the corresponding api/[controller]/... routes exist in the controller.
4. Validate by opening the canonical demo URL for the affected sample route.

## Primary Responsibilities

- Identify the correct subsystem/files quickly using the routing/metadata rules above.
- Implement safe, minimal changes aligned with repo rules.
- Provide clear, reviewable steps and a brief validation plan.
- Escalate when blocked (routing mismatch, asset loading, CORS/service reachability, or theme route issues).