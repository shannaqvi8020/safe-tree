import React from 'react';
import { useForm } from '@/contexts/FormContext';

const VersionBSection5 = () => {
  const { triggerForm } = useForm();

  const handleLinkClick = (e: React.MouseEvent) => {
    e.preventDefault();
    triggerForm();
  };

  return (
    <section className="py-4 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">
            "Before You Say Yes, Ask These 7 Questions."
          </h2>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">
            You might've already found someone.<br />
            The quote might be in your inbox right now.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-6">
            That's exactly when <a href="#" onClick={handleLinkClick} className="text-blue-600 underline hover:text-blue-800 transition-colors">this guide matters</a> most.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-6">
            It doesn't tell you who to hire — just how to protect yourself if something goes wrong.
          </p>
          
          <div className="bg-blue-800 text-white rounded-xl p-6 my-8 shadow-lg">
            <h4 className="font-bold text-white mb-6 text-lg">Inside, you'll get the questions every homeowner should ask before a single branch gets cut:</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-blue-300 font-bold text-lg">→</span>
                <span className="text-gray-100 font-medium">"Are they licensed and insured?"</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-300 font-bold text-lg">→</span>
                <span className="text-gray-100 font-medium">"Who's responsible if they damage your neighbor's property?"</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-300 font-bold text-lg">→</span>
                <span className="text-gray-100 font-medium">"Will your insurance actually back you up?"</span>
              </li>
            </ul>
          </div>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">
            It's free.<br />
            It's fast.<br />
            And it could keep your name out of a courtroom. Download it now.
          </p>
        </div>
      </div>
    </section>
  );
};

export default VersionBSection5;
