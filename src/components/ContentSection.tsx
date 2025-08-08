import { AlertTriangle } from "lucide-react";
import PerformantImage from "@/components/ui/PerformantImage";

interface ContentSectionProps {
  headline: string;
  body?: string;
  bullets?: string[];
  checklist?: string[];
  quote?: string;
  note?: string;
  closing?: string;
  benefits?: string[];
  isAlternate?: boolean;
  image?: string;
  imageAlt?: string;
}

const ContentSection = ({ 
  headline, 
  body, 
  bullets, 
  checklist, 
  quote, 
  note, 
  closing, 
  benefits,
  isAlternate = false,
  image,
  imageAlt
}: ContentSectionProps) => {
  return (
    <section className={`py-12 md:py-20 px-4 ${isAlternate ? 'bg-gradient-to-br from-slate-50 to-slate-100' : 'bg-white'}`}>
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 md:mb-12">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6 text-slate-800 leading-tight">
            {headline}
          </h2>
          
          {body && (
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed">
              {body}
            </p>
          )}
        </div>
        
        {bullets && (
          <div className={`grid gap-8 md:gap-12 mb-8 md:mb-12 ${image ? 'lg:grid-cols-2 items-start' : 'grid-cols-1'}`}>
            <div className="space-y-4 md:space-y-6">
              {bullets.map((bullet, index) => (
                <div key={index} className="flex items-start gap-4 bg-white p-4 md:p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
                  <div className="bg-amber-100 rounded-full p-2 flex-shrink-0">
                    <AlertTriangle className="text-amber-600" size={20} />
                  </div>
                  <p className="text-slate-700 leading-relaxed font-medium text-base md:text-lg">{bullet}</p>
                </div>
              ))}
            </div>
            
            {image && (
              <div className="lg:order-last">
                <PerformantImage
                  src={image}
                  alt={imageAlt || "Supporting visual"}
                  className="w-full h-auto rounded-xl shadow-lg object-cover"
                  width={600}
                  height={400}
                  mobileWidth={400}
                  mobileHeight={267}
                />
              </div>
            )}
          </div>
        )}
        
        {/* If no bullets but there's an image, show it standalone */}
        {!bullets && image && (
          <div className="mb-8 md:mb-12">
            <PerformantImage
              src={image}
              alt={imageAlt || "Supporting visual"}
              className="w-full max-w-2xl mx-auto h-auto rounded-xl shadow-lg object-cover"
              width={800}
              height={600}
              mobileWidth={400}
              mobileHeight={300}
            />
          </div>
        )}
        
        {quote && (
          <div className="my-8 md:my-12">
            <blockquote className="text-xl md:text-2xl font-bold text-slate-800 italic border-l-4 border-slate-400 pl-6 md:pl-8 py-4 bg-slate-50 rounded-r-lg">
              "{quote}"
            </blockquote>
          </div>
        )}
        
        {note && (
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-l-4 border-amber-400 rounded-lg p-6 md:p-8 my-8 md:my-12 shadow-sm">
            <p className="text-slate-800 font-semibold text-base md:text-lg leading-relaxed">{note}</p>
          </div>
        )}
        
        {checklist && (
          <div className="bg-slate-800 text-white rounded-xl p-6 md:p-8 my-8 md:my-12 shadow-lg">
            <h4 className="font-bold text-white mb-6 text-lg md:text-xl">Questions to Ask:</h4>
            <ul className="space-y-3 md:space-y-4">
              {checklist.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-green-400 font-bold text-lg">→</span>
                  <span className="text-gray-100 font-medium text-base md:text-lg">"{item}"</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        
        {benefits && (
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-6 md:p-8 my-8 md:my-12 shadow-sm">
            <h4 className="font-bold text-green-800 mb-6 text-lg md:text-xl">With a licensed professional, you get:</h4>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-green-600 font-bold text-lg">✓</span>
                  <span className="text-green-800 font-medium text-base md:text-lg">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        
        {closing && (
          <div className="mt-8 md:mt-12 text-center">
            <p className="text-lg md:text-xl text-slate-700 leading-relaxed font-semibold bg-slate-100 p-6 md:p-8 rounded-xl italic">
              {closing}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ContentSection;
