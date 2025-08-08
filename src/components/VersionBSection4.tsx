import React from 'react';
import { useForm } from '@/contexts/FormContext';

const VersionBSection4 = () => {
  const { triggerForm } = useForm();

  const handleLinkClick = (e: React.MouseEvent) => {
    e.preventDefault();
    triggerForm();
  };

  return (
    <section className="py-4 px-4 bg-slate-50">
      <div className="max-w-4xl mx-auto">
        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">
            "One Simple Checklist to Keep the Liability Off Your Back."
          </h2>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">
            This isn't about learning the law.<br />
            It's about covering your bases — before someone else's mistake becomes your problem.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-6">
            That's why we built a <a href="#" onClick={handleLinkClick} className="text-blue-600 underline hover:text-blue-800 transition-colors">7-point checklist</a> designed specifically for homeowners <a href="#" onClick={handleLinkClick} className="text-blue-600 underline hover:text-blue-800 transition-colors">hiring tree services in Virginia</a>.
          </p>
          
          <div className="bg-white border border-blue-200 rounded-lg p-6 my-8">
            <h4 className="font-bold text-blue-800 mb-4 text-lg">It walks you through:</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold text-lg">✓</span>
                <span className="text-slate-700 font-medium">The one detail that decides whether your policy protects you — or leaves you holding the bill</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold text-lg">✓</span>
                <span className="text-slate-700 font-medium">Which licenses and permits actually matter (and how to check them in 30 seconds)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold text-lg">✓</span>
                <span className="text-slate-700 font-medium">The most common contractor red flags homeowners miss — even the "nice guy" types</span>
              </li>
            </ul>
          </div>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">
            You don't need a background in insurance.<br />
            You just need to know what to ask before anyone starts cutting. Download the checklist.
          </p>
        </div>
      </div>
    </section>
  );
};

export default VersionBSection4;
