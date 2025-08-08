
import React from 'react';
import PerformantImage from "@/components/ui/PerformantImage";

const VersionBSection6 = () => {
  return (
    <section className="py-4 px-4 bg-slate-50">
      <div className="max-w-4xl mx-auto">
        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">
            "It's Just a Tree Job — Until Something Goes Wrong."
          </h2>
          
          <ul className="text-lg leading-relaxed text-slate-700 mb-6 space-y-2 list-disc list-outside pl-6">
            <li>Most people don't think twice.</li>
            <li>They assume their policy will protect them.</li>
            <li>They assume the contractor knows what they're doing.</li>
          </ul>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">
            But assumptions don't hold up in court.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-6">
            Paperwork does.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-6">
            This guide helps you catch the gaps before they cost you thousands.
          </p>
          
          {/* Professional crew image */}
          <div className="mb-8">
            <PerformantImage
              src="/lovable-uploads/e0d62584-3de3-46bb-9e7c-d6791a5eba50.png"
              alt="Homeowner watching insured tree service crew set up safety cones and ropes around a large oak tree."
              className="w-full max-w-2xl mx-auto rounded-lg shadow-lg border border-slate-200 object-fill"
              width={800}
              height={600}
              mobileWidth={400}
              mobileHeight={300}
            />
          </div>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4 font-semibold text-center">
            Get your guide above — no spam, no strings.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700 font-semibold text-center">
            Just the kind of checklist you'll be glad you had (and hope you never need).
          </p>
        </div>
      </div>
    </section>
  );
};

export default VersionBSection6;
