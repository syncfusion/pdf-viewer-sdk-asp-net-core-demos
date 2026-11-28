using Microsoft.AspNetCore.Mvc;

namespace EJ2CoreSampleBrowser.Controllers.PdfViewer
{
    public partial class PdfViewerController : Controller
    {
        public ActionResult PdfNavigation()
        {
            return View();
        }
    }
}