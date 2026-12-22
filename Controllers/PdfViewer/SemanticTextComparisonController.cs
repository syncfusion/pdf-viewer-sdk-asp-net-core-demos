using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using Microsoft.AspNetCore.Mvc;
using Syncfusion.EJ2.PdfViewer;
using EJ2CoreSampleBrowser.Models;
using Syncfusion.EJ2.Navigations;
using System.ComponentModel.DataAnnotations;

namespace EJ2CoreSampleBrowser.Controllers.PdfViewer
{
    public partial class PdfViewerController : Controller
    {
        // GET: SemanticTextComparison
        public IActionResult SemanticTextComparison()
        {
            return View();
        }
    }
}