
import { scrollToElement } from "../utils/scrollUtils";

const Footer = () => {
  const handleContactClick = (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToElement('consultation-form');
  };

  return (
    <footer className="bg-slate-900 text-white py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center">
          <h3 className="text-lg font-semibold mb-4">Charlottesville Tree Safety Guide</h3>
          <p className="text-slate-400 mb-6 max-w-2xl mx-auto">
            Connecting homeowners with licensed, insured tree service professionals in Charlottesville, Virginia.
          </p>
          
          <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-slate-400">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <span>•</span>
            <a 
              href="#" 
              onClick={handleContactClick}
              className="hover:text-white transition-colors"
            >
              Contact
            </a>
          </div>
          
          <div className="mt-6 pt-6 border-t border-slate-700">
            <p className="text-slate-500 text-sm">
              © 2024 Charlottesville Tree Safety Guide. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
