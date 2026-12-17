# PDF Viewer ASP.NET Core Sample Browser
This repository contains the demos of Syncfusion� ASP.NET core Components. This is the best place to check our controls to get more insight into the usage of APIs.

## Prerequisites

- Install the .NET SDK for the version of the project you want to run. Check installed SDKs with `dotnet --list-sdks`.
- Package restore requires access to NuGet.org.
- Provide a valid Syncfusion license key in the root-level `SyncfusionLicense.txt`. The application registers this key when it starts.

## Build and run

Run these commands from the repository root in PowerShell. Choose one project; the build command restores NuGet packages automatically, and the run command starts the project without rebuilding.

### .NET 8

```powershell
dotnet build .\EJ2CoreSampleBrowser_NET8.sln
dotnet run --no-build --project .\EJ2CoreSampleBrowser_NET8.csproj
```

### .NET 9

```powershell
dotnet build .\EJ2CoreSampleBrowser_NET9.sln
dotnet run --no-build --project .\EJ2CoreSampleBrowser_NET9.csproj
```

### .NET 10

```powershell
dotnet build .\EJ2CoreSampleBrowser_NET10.sln
dotnet run --no-build --project .\EJ2CoreSampleBrowser_NET10.csproj
```

### .NET 11

```powershell
dotnet build .\EJ2CoreSampleBrowser_NET11.sln
dotnet run --no-build --project .\EJ2CoreSampleBrowser_NET11.csproj
```

The configured launch profile opens the sample at [http://localhost:61596/pdfviewer/default](http://localhost:61596/pdfviewer/default). Stop the application with `Ctrl+C`.

To build without running, use the matching `dotnet build` command above. To run and let .NET build automatically, omit `--no-build` from the `dotnet run` command.

## Hosted PDF documents

The default PDF Viewer sample loads the hosted Syncfusion `pdf-succinctly.pdf` document from `https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf` through the `documentPath` property. Other demos use the same CDN and bundled PDF files from `wwwroot/PdfViewer`.

To use another public PDF, update `documentPath` in the corresponding `.cshtml` view with a direct HTTPS URL or a file name that exists in `wwwroot/PdfViewer`. A direct remote URL requires the document host to allow browser cross-origin requests. Adding CORS settings to this application cannot change the remote host's policy.

The server-side PDF Viewer API at `api/PdfViewer/Load` can also download an HTTP or HTTPS document requested by the viewer and process it through Syncfusion PDF Viewer services. The server resolves bundled file names from `wwwroot/PdfViewer`; use a trusted, public, direct URL for remote documents. Private or authenticated documents require an authorization and hosting setup that is appropriate for your application.