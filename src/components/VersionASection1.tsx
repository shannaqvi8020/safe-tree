
import React from "react";
import PerformantImage from "@/components/ui/PerformantImage";

const VersionASection1 = () => {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    console.warn('Failed to load image:', e.currentTarget.src);
    e.currentTarget.style.display = 'none';
  };

  return (
    <section className="py-4 md:py-6 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
            It Seemed Like a Simple Way to Save a Few Bucks
          </h2>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">
            Deborah R. of Richmond had a storm-damaged maple leaning across her yard. Licensed tree services quoted $2,800 to $4,200 to cut, grind, and haul everything away.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">
            Then three men knocked on her door with a bargain: "Cash only—$250 up front and we'll finish today." No contracts, no insurance paperwork, but at that price she said yes.
          </p>
          
          {/* Second image - Person with chainsaw */}
          <div className="my-4 md:my-6">
            <PerformantImage
              src="/lovable-uploads/a2a1d6b1-01b5-4283-80bc-1877fb4603b6.png"
              alt="Professional tree worker with chainsaw demonstrating proper tree removal equipment"
              className="w-full max-w-2xl mx-auto rounded-lg shadow-lg border border-slate-200"
              width={800}
              height={600}
              mobileWidth={400}
              mobileHeight={300}
            />
          </div>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">
            "They didn't have enough equipment, but the price sounded like a blessing," Deborah told NBC-12.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">
            Minutes after she handed over the check, the crew demanded a blank check "for extra equipment." Deborah refused. They pocketed her $250 deposit and vanished—leaving the hazardous tree still blocking her yard.
          </p>
          
          {/* Third image - Large fallen tree damaging fence */}
          <div className="my-4 md:my-6">
            <PerformantImage
              src="/lovable-uploads/a489daf8-78b3-4d54-95ec-c694083f247c.png"
              alt="Large fallen tree blocking yard and damaging residential fence"
              className="w-full max-w-2xl mx-auto rounded-lg shadow-lg border border-slate-200"
              width={800}
              height={600}
              mobileWidth={400}
              mobileHeight={300}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default VersionASection1;
