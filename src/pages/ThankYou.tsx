
import { CheckCircle, Download, Home } from "lucide-react";
import { Link } from "react-router-dom";

const ThankYou = () => {
  const pdfDownloadUrl = "https://drive.google.com/uc?export=download&id=1r8v3WIRE0gXyqaVCScDxuOPF5FiSfscg";

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <div className="max-w-2xl mx-auto text-center">
        <div className="bg-white rounded-2xl p-12 shadow-2xl">
          <div className="mb-8">
            <CheckCircle className="mx-auto text-green-600 mb-6" size={80} />
            <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">Thank You!</h1>
            <h2 className="text-2xl font-semibold text-slate-700 mb-6">Your Free Checklist Is Ready to Download</h2>
          </div>

          <div className="mb-8">
            <p className="text-lg text-slate-600 mb-4 leading-relaxed">
              We've sent your free Tree Safety Guide to your email address. You can also download it immediately using the button below.
            </p>
            <p className="text-slate-600 mb-6">
              This comprehensive checklist will help you avoid the costly mistakes that catch so many homeowners off guard.
            </p>
          </div>

          {/* PDF Download Button */}
          <div className="mb-8">
            <a 
              href={pdfDownloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-green-600 hover:bg-green-700 text-white font-bold text-xl px-8 py-4 rounded-lg shadow-lg transform hover:scale-105 transition-all"
            >
              <Download size={24} />
              Download Your Free PDF Guide
            </a>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-8">
            <h3 className="text-lg font-semibold text-amber-800 mb-3">What's in Your Guide?</h3>
            <div className="text-left space-y-2 text-amber-700">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                <span>Essential questions to ask any tree service before hiring</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                <span>Critical documents to verify (and how to verify them)</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                <span>Red flags that signal potential problems</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                <span>Permit and legal requirements for your area</span>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <p className="text-slate-600 text-sm mb-4">
              Don't see the email? Check your spam folder or contact us.
            </p>
          </div>

          <Link to="/" className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-800 font-medium transition-colors">
            <Home size={16} />
            Return to Article
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ThankYou;
