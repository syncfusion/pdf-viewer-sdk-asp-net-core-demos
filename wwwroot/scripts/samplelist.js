if (!window) {

    var window = exports.window = {};
}
window.samplesList = [
    {
        "name": "PDF Viewer",
        "directory": "PdfViewer",
        "category": "Viewer",
        "type": "update",
        "samples": [
            {
                "url": "Default",
                "name": "Default Functionalities",
                "category": "PDF Viewer",
                "order": 0,
                "component": "PdfViewer",
                "dir": "PdfViewer",
                "parentId": "048",
                "uid": "0048480",
                "sourceFiles": [
                    { "displayName": "Default.cshtml", path: "../Views/PdfViewer/Default.cshtml" },
                    { "displayName": "DefaultController.cs", path: "../Controllers/PdfViewer/DefaultController.cs" }
                ]
            },
            {
                "url": "PdfNavigation",
                "name": "Programmatic Navigation",
                "category": "Navigation",
                "order": 2,
                "type": "new",
                "component": "PdfViewer",
                "dir": "PdfViewer",
                "parentId": "048",
                "uid": "00484PN",
                "sourceFiles": [
                    { "displayName": "PdfNavigation.cshtml", path: "../Views/PdfViewer/PdfNavigation.cshtml" },
                    { "displayName": "PdfNavigationController.cs", path: "../Controllers/PdfViewer/PdfNavigationController.cs" }
                ]
            },
            {
                "url": "ReadOnly",
                "name": "Read-Only",
                "category": "Document Security",
                "order": 3,
                "component": "PdfViewer",
                "dir": "PdfViewer",
                "parentId": "048",
                "uid": "0048481",
                "sourceFiles": [
                    { "displayName": "ReadOnly.cshtml", path: "../Views/PdfViewer/ReadOnly.cshtml" },
                    { "displayName": "ReadOnlyController.cs", path: "../Controllers/PdfViewer/ReadOnlyController.cs" }
                ]
            },
            {
                "url": "UserRestrictions",
                "name": "User-based Editing Restrictions",
                "category": "Document Security",
                "order": 3,
                "component": "PdfViewer",
                "dir": "PdfViewer",
                "parentId": "048",
                "type": "new",
                "uid": "0048499",
                "sourceFiles": [
                    { "displayName": "UserRestrictions.cshtml", path: "../Views/PdfViewer/UserRestrictions.cshtml" },
                    { "displayName": "UserRestrictionsController.cs", path: "../Controllers/PdfViewer/UserRestrictionsController.cs" }
                ]
            },
            {
                "url": "DocumentList",
                "name": "Document List",
                "category": "File Management",
                "order": 4,
                "component": "PdfViewer",
                "dir": "PdfViewer",
                "parentId": "048",
                "uid": "0048482",
                "sourceFiles": [
                    { "displayName": "DocumentList.cshtml", path: "../Views/PdfViewer/DocumentList.cshtml" },
                    { "displayName": "DocumentListController.cs", path: "../Controllers/PdfViewer/DocumentListController.cs" }
                ]
            },
            {
                "url": "MultiFormatViewer",
                "name": "Multi-Format Viewer",
                "category": "File Management",
                "order": 4,
                "component": "PdfViewer",
                "dir": "PdfViewer",
                "parentId": "048",
                "uid": "0048483",
                "sourceFiles": [
                    { "displayName": "MultiFormatViewer.cshtml", path: "../Views/PdfViewer/MultiFormatViewer.cshtml" },
                    { "displayName": "MultiFormatViewerController.cs", path: "../Controllers/PdfViewer/MultiFormatViewerController.cs" }
                ]
            },
            {
                "url": "OrganizePages",
                "name": "Organize Pages",
                "category": "Editor",
                "order": 5,
                "component": "PdfViewer",
                "dir": "PdfViewer",
                "parentId": "048",
                "uid": "0048484",
                "sourceFiles": [
                    { "displayName": "OrganizePages.cshtml", path: "../Views/PdfViewer/OrganizePages.cshtml" },
                    { "displayName": "OrganizePagesController.cs", path: "../Controllers/PdfViewer/OrganizePagesController.cs" }
                ]
            },
            {
                "url": "Redaction",
                "name": "Redaction",
                "category": "Editor",
                "order": 5,
                "component": "PdfViewer",
                "dir": "PdfViewer",
                "parentId": "048",
                "uid": "0048485",
                "sourceFiles": [
                    { "displayName": "Redaction.cshtml", path: "../Views/PdfViewer/Redaction.cshtml" },
                    { "displayName": "RedactionController.cs", path: "../Controllers/PdfViewer/RedactionController.cs" }
                ]
            },
            {
                "url": "SemanticTextComparison",
                "name": "Semantic Text Comparison",
                "category": "Comparison",
                "order": 6,
                "component": "PdfViewer",
                "dir": "PdfViewer",
                "parentId": "048",
                "uid": "00484ST",
                "type": "new",
                "sourceFiles": [
                    { "displayName": "SemanticTextComparison.cshtml", path: "../Views/PdfViewer/SemanticTextComparison.cshtml" },
                    { "displayName": "SemanticTextComparisonController.cs", path: "../Controllers/PdfViewer/SemanticTextComparisonController.cs" }
                ]
            },
            {
                "url": "CustomToolbar",
                "name": "Toolbar",
                "category": "Customization",
                "order": 7,
                "component": "PdfViewer",
                "dir": "PdfViewer",
                "parentId": "048",
                "uid": "0048486",
                "sourceFiles": [
                    { "displayName": "CustomToolbar.cshtml", path: "../Views/PdfViewer/CustomToolbar.cshtml" },
                    { "displayName": "CustomToolbarController.cs", path: "../Controllers/PdfViewer/CustomToolbarController.cs" }
                ]
            },
            {
                "url": "PrimaryToolbarCustomization",
                "name": "Primary Toolbar Customization",
                "category": "Customization",
                "order": 7,
                "component": "PdfViewer",
                "dir": "PdfViewer",
                "parentId": "048",
                "type": "new",
                "uid": "0048498",
                "sourceFiles": [
                    { "displayName": "PrimaryToolbarCustomization.cshtml", path: "../Views/PdfViewer/PrimaryToolbarCustomization.cshtml" },
                    { "displayName": "PrimaryToolbarCustomizationController.cs", path: "../Controllers/PdfViewer/PrimaryToolbarCustomizationController.cs" }
                ]
            },
            {
                "url": "CustomContextMenu",
                "name": "Context Menu",
                "category": "Customization",
                "order": 7,
                "component": "PdfViewer",
                "dir": "PdfViewer",
                "parentId": "048",
                "type": "update",
                "uid": "0048487",
                "sourceFiles": [
                    { "displayName": "CustomContextMenu.cshtml", path: "../Views/PdfViewer/CustomContextMenu.cshtml" },
                    { "displayName": "CustomContextMenuController.cs", path: "../Controllers/PdfViewer/CustomContextMenuController.cs" }
                ]
            },
            {
                "url": "RightToLeft",
                "name": "Right To Left",
                "category": "Localization",

                "order": 8,
                "component": "PdfViewer",
                "dir": "PdfViewer",
                "parentId": "048",

                "uid": "0048488",
                "sourceFiles": [
                    { "displayName": "RightToLeft.cshtml", path: "../Views/PdfViewer/RightToLeft.cshtml" },
                    { "displayName": "RightToLeftController.cs", path: "../Controllers/PdfViewer/RightToLeftController.cs" }
                ]
            },
            {
                "url": "FormFilling",
                "name": "Form Filling",
                "category": "PDF Form",

                "order": 9,
                "component": "PdfViewer",
                "dir": "PdfViewer",
                "parentId": "048",

                "uid": "0048489",
                "sourceFiles": [
                    { "displayName": "FormFilling.cshtml", path: "../Views/PdfViewer/FormFilling.cshtml" },
                    { "displayName": "FormFillingController.cs", path: "../Controllers/PdfViewer/FormFillingController.cs" }
                ]
            },
            {
                "url": "FormDesigner",
                "name": "Form Designer",
                "category": "PDF Form",

                "order": 9,
                "component": "PdfViewer",
                "dir": "PdfViewer",
                "parentId": "048",

                "uid": "0048490",
                "sourceFiles": [
                    { "displayName": "FormDesigner.cshtml", path: "../Views/PdfViewer/FormDesigner.cshtml" },
                    { "displayName": "FormDesignerController.cs", path: "../Controllers/PdfViewer/FormDesignerController.cs" }
                ]
            },
            {
                "url": "ESigningFormDesigner",
                "name": "eSigning Form Designer",
                "category": "PDF Form",

                "order": 9,
                "component": "PdfViewer",
                "dir": "PdfViewer",
                "parentId": "048",
                "hideOnDevice": true,

                "uid": "0048491",
                "sourceFiles": [
                    { "displayName": "ESigningFormDesigner.cshtml", path: "../Views/PdfViewer/ESigningFormDesigner.cshtml" },
                    { "displayName": "ESigningFormDesigner.cs", path: "../Controllers/PdfViewer/ESigningFormDesigner.cs" }
                ]
            },
            {
                "url": "ESigningPdfForms",
                "name": "eSigning PDF Forms",
                "category": "PDF Form",

                "order": 9,
                "component": "PdfViewer",
                "dir": "PdfViewer",
                "parentId": "048",

                "uid": "0048492",
                "sourceFiles": [
                    { "displayName": "ESigningPdfForms.cshtml", path: "../Views/PdfViewer/ESigningPdfForms.cshtml" },
                    { "displayName": "ESigningPdfForms.cs", path: "../Controllers/PdfViewer/ESigningPdfForms.cs" }
                ]
            },
            {
                "url": "Annotations",
                "name": "Annotations",
                "category": "Annotation",
                "order": 10,
                "component": "PdfViewer",
                "dir": "PdfViewer",
                "parentId": "048",
                "uid": "0048493",
                "type": "update",
                "sourceFiles": [
                    { "displayName": "Annotations.cshtml", path: "../Views/PdfViewer/Annotations.cshtml" },
                    { "displayName": "AnnotationsController.cs", path: "../Controllers/PdfViewer/AnnotationsController.cs" }
                ]
            },
            {
                "url": "ProgrammaticOperations",
                "name": "Programmatic Operations",
                "category": "Annotation",
                "order": 10,
                "component": "PdfViewer",
                "dir": "PdfViewer",
                "parentId": "048",
                "uid": "0048494",
                "sourceFiles": [
                    { "displayName": "ProgrammaticOperations.cshtml", path: "../Views/PdfViewer/ProgrammaticOperations.cshtml" },
                    { "displayName": "ProgrammaticOperationsController.cs", path: "../Controllers/PdfViewer/ProgrammaticOperationsController.cs" }
                ]
            },
            {
                "url": "PdfTextExtractor",
                "name": "Text Extractor",
                "category": "Annotation",
                "order": 10,
                "component": "PdfViewer",
                "dir": "PdfViewer",
                "parentId": "048",
                "uid": "00484TX",
                "type": "new",
                "sourceFiles": [
                    { "displayName": "PdfTextExtractor.cshtml", path: "../Views/PdfViewer/PdfTextExtractor.cshtml" },
                    { "displayName": "PdfTextExtractorController.cs", path: "../Controllers/PdfViewer/PdfTextExtractorController.cs" }
                ]
            },
            {
                "url": "HandWrittenSignature",
                "name": "HandWritten Signature",
                "category": "Signature",

                "order": 11,
                "component": "PdfViewer",
                "dir": "PdfViewer",
                "parentId": "048",

                "uid": "0048495",
                "sourceFiles": [
                    { "displayName": "HandWrittenSignature.cshtml", path: "../Views/PdfViewer/HandWrittenSignature.cshtml" },
                    { "displayName": "HandWrittenSignatureController.cs", path: "../Controllers/PdfViewer/HandWrittenSignatureController.cs" }
                ]
            },
            {
                "url": "InvisibleDigitalSignature",
                "name": "Invisible Digital Signature",
                "category": "Signature",
                "order": 11,
                "component": "PdfViewer",
                "dir": "PdfViewer",
                "parentId": "048",
                "uid": "0048496",
                "sourceFiles": [
                    { "displayName": "InvisibleDigitalSignature.cshtml", path: "../Views/PdfViewer/InvisibleDigitalSignature.cshtml" },
                    { "displayName": "InvisibleDigitalSignatureController.cs", path: "../Controllers/PdfViewer/InvisibleDigitalSignatureController.cs" }
                ]
            },
            {
                "url": "VisibleDigitalSignature",
                "name": "Visible Digital Signature",
                "category": "Signature",
                "order": 11,
                "component": "PdfViewer",
                "dir": "PdfViewer",
                "parentId": "048",
                "uid": "0048497",
                "sourceFiles": [
                    { "displayName": "VisibleDigitalSignature.cshtml", path: "../Views/PdfViewer/VisibleDigitalSignature.cshtml" },
                    { "displayName": "VisibleDigitalSignatureController.cs", path: "../Controllers/PdfViewer/VisibleDigitalSignatureController.cs" }
                ]
            }
        ],
        "order": 10,
        "uid": "048"
    }
]
