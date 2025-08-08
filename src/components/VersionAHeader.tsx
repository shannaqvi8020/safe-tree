
import React from "react";
import PerformantImage from "@/components/ui/PerformantImage";

// Page Variant A – Horror Story Version
const VersionAHeader = () => {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    console.warn('Failed to load image:', e.currentTarget.src);
    // Hide broken image gracefully
    e.currentTarget.style.display = 'none';
  };

  return (
    <header className="bg-white py-4 md:py-6 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 leading-tight mb-3">
          She Hired the Wrong Tree Crew. That Decision Is Still Costing Her Thousands.
        </h1>
        <p className="text-lg md:text-xl text-slate-600 font-medium mb-6">
          "I thought I was being smart. I was so wrong."
        </p>
        
        {/* First image - Fallen tree damaging fence */}
        <div className="mb-4">
          <PerformantImage
            src="/lovable-uploads/2893f41f-85f9-4f5d-80fc-51fb1444df30.png"
            alt="Fallen tree causing damage to residential property fence"
            className="w-full max-w-2xl mx-auto rounded-lg shadow-lg border border-slate-200 hero-image"
            width={800}
            height={600}
            mobileWidth={400}
            mobileHeight={300}
            priority={true}
          />
        </div>
      </div>
    </header>
  );
};

export default VersionAHeader;
