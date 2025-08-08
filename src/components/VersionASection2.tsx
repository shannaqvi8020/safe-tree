
import React from "react";
import PerformantImage from "@/components/ui/PerformantImage";

const VersionASection2 = () => {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    console.warn('Failed to load image:', e.currentTarget.src);
    e.currentTarget.style.display = 'none';
  };

  return (
    <section className="py-4 md:py-6 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
            That's When the Blame Started Flying
          </h2>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">
            With the tree still leaning, Deborah couldn't get contractors in to assess the damage the storm had already done to her bathroom floor and exterior wall. Tiles kept caving in; cracks widened every week.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">
            Local builders told her the structural fixes alone could top $6,000+—and she still had to pay a licensed crew to finish the tree job the scammers abandoned. The $250 she lost was just the first hit.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">
            The deposit handed to scammers: $250. Proper, insured removal and haul-off: $2,800. Structural repairs to cracked floor and walls: $4,300.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4 font-semibold">Total out-of-pocket risk: $7,350—and climbing.</p>
          
          {/* Fourth image - Credit cards and bills */}
          <div className="my-4 md:my-6">
            <PerformantImage
              src="/lovable-uploads/3c53b846-8d5f-43f8-ba63-6f3c5040f5a2.png"
              alt="Credit cards and bills representing mounting financial costs"
              className="w-full max-w-2xl mx-auto rounded-lg shadow-lg border border-slate-200"
              width={800}
              height={600}
              mobileWidth={400}
              mobileHeight={300}
            />
          </div>
          
          <p className="text-sm text-slate-500 italic">
            Source: NBC-12 Richmond
          </p>
        </div>
      </div>
    </section>
  );
};

export default VersionASection2;
