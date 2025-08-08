
import { Shield, CheckCircle, Phone, Clock } from "lucide-react";
import { scrollToElement } from "../utils/scrollUtils";

const SolutionSection = () => {
  const handleCtaClick = () => {
    scrollToElement('consultation-form');
  };

  return (
    <section className="py-16 px-4 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-slate-800">
            There's a Better Way
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            We connect you with licensed, insured tree service professionals who follow proper safety standards
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
          <div>
            <h3 className="text-2xl font-bold text-slate-800 mb-6">
              With Licensed Professionals, You Get:
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-start gap-4 bg-white p-4 rounded-lg border border-slate-200">
                <CheckCircle className="text-slate-600 mt-1" size={24} />
                <div>
                  <h4 className="font-semibold text-slate-800">Complete Insurance Coverage</h4>
                  <p className="text-slate-600">Workers' comp and liability that actually protects you</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 bg-white p-4 rounded-lg border border-slate-200">
                <CheckCircle className="text-slate-600 mt-1" size={24} />
                <div>
                  <h4 className="font-semibold text-slate-800">Permit Handling</h4>
                  <p className="text-slate-600">They know local regulations and take responsibility</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 bg-white p-4 rounded-lg border border-slate-200">
                <CheckCircle className="text-slate-600 mt-1" size={24} />
                <div>
                  <h4 className="font-semibold text-slate-800">Professional Standards</h4>
                  <p className="text-slate-600">ISA-certified arborists who know proper techniques</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 bg-white p-4 rounded-lg border border-slate-200">
                <CheckCircle className="text-slate-600 mt-1" size={24} />
                <div>
                  <h4 className="font-semibold text-slate-800">Written Contracts</h4>
                  <p className="text-slate-600">Clear scope, cleanup plans, and recourse if needed</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-slate-200">
            <div className="text-center mb-6">
              <Shield className="mx-auto text-slate-600 mb-4" size={48} />
              <h3 className="text-2xl font-bold text-slate-800">
                Don't Risk Your Property or Safety
              </h3>
            </div>
            
            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-3 text-slate-700">
                <div className="w-2 h-2 bg-slate-400 rounded-full"></div>
                <span>Licensed professionals only</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700">
                <div className="w-2 h-2 bg-slate-400 rounded-full"></div>
                <span>Free safety assessments</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700">
                <div className="w-2 h-2 bg-slate-400 rounded-full"></div>
                <span>No obligation consultations</span>
              </div>
            </div>
            
            <button 
              onClick={handleCtaClick}
              className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold py-4 px-6 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-200 mb-4"
            >
              Get Connected with Trusted Professionals
            </button>
            
            <div className="text-center">
              <p className="text-slate-500 text-sm mb-2">Emergency? Call directly:</p>
              <a href="tel:+1434555TREE" className="inline-flex items-center gap-2 text-slate-700 hover:text-amber-600 font-semibold transition-colors">
                <Phone size={16} />
                (434) 555-TREE
              </a>
            </div>
          </div>
        </div>

        {/* Urgency Element */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Clock className="text-amber-600" size={24} />
            <h4 className="font-bold text-amber-800 text-lg">Limited Availability</h4>
          </div>
          <p className="text-amber-700">
            We only work with a select network of vetted contractors, and they book up quickly. 
            Get your free consultation scheduled before they're all booked.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
