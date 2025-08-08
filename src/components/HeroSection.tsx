
import { Shield, Award, Users, Phone, Star } from "lucide-react";
import { scrollToElement } from "../utils/scrollUtils";

interface HeroProps {
  headline: string;
  subheadline: string;
  ctaText: string;
}

const HeroSection = ({ headline, subheadline, ctaText }: HeroProps) => {
  const handleCtaClick = () => {
    scrollToElement('consultation-form');
  };

  return (
    <section 
      className="relative bg-cover bg-center bg-no-repeat text-white py-20 md:py-32 px-4"
      style={{
        backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.8)), url('/lovable-uploads/aa960880-3e38-4199-a250-c6069fcd9088.png')`
      }}
    >
      <div className="max-w-5xl mx-auto text-center">
        {/* Main Headlines */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight text-white drop-shadow-lg">
          We Thought It Was Just a Tree Job.{" "}
          <span className="block text-amber-400">We Were Wrong.</span>
        </h1>
        
        <p className="text-xl md:text-2xl mb-12 text-slate-200 max-w-3xl mx-auto leading-relaxed">
          One mistake doesn't just cost you money. It costs you peace of mind.
        </p>

        {/* Compact Social Proof */}
        <div className="bg-white/95 backdrop-blur-sm rounded-xl p-6 mb-10 max-w-2xl mx-auto text-slate-800">
          <div className="flex items-center justify-center gap-2 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="text-amber-500 fill-amber-500" size={20} />
            ))}
            <span className="text-lg font-semibold ml-2">5.0 • 120+ Charlottesville reviews</span>
          </div>
          
          <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
            <div className="flex items-center gap-2">
              <Shield className="text-slate-600 flex-shrink-0" size={16} />
              <span className="font-medium">Licensed & Insured</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="text-slate-600 flex-shrink-0" size={16} />
              <span className="font-medium">ISA Certified</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="text-slate-600 flex-shrink-0" size={16} />
              <span className="font-medium">Serving Since 2007</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="text-slate-600 flex-shrink-0" size={16} />
              <span className="font-medium">Real Accountability</span>
            </div>
          </div>
        </div>

        {/* Primary CTA */}
        <div className="space-y-6">
          <button 
            onClick={handleCtaClick}
            className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold text-xl py-4 px-12 rounded-lg shadow-2xl transform hover:scale-105 transition-all duration-200"
          >
            {ctaText}
          </button>
          
          <div className="text-center">
            <p className="text-slate-300 text-sm mb-2">Emergency? Call directly:</p>
            <a href="tel:+1434555TREE" className="inline-flex items-center gap-2 text-white hover:text-amber-400 font-bold text-xl transition-colors">
              <Phone size={20} />
              (434) 555-TREE
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
