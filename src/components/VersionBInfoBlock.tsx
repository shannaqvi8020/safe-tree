
import React from 'react';
import { useForm } from '@/contexts/FormContext';

const VersionBInfoBlock = () => {
  const { triggerForm } = useForm();

  const handleLinkClick = (e: React.MouseEvent) => {
    e.preventDefault();
    triggerForm();
  };

  return (
    <section className="py-6 px-4 bg-amber-50 border-y-2 border-amber-200">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg p-6 shadow-lg border border-amber-300">
          <h2 className="text-2xl md:text-3xl font-bold text-amber-900 mb-4">
            Most Homeowners Think "Insured and Licensed" Means They're Protected
          </h2>
          
          <div className="bg-amber-100 border-l-4 border-amber-500 p-4 mb-6">
            <p className="text-lg leading-relaxed text-amber-800 font-medium">
              But Bankrate's 2025 explainer confirms that "preventive or no-damage removals are never covered under a standard homeowners policy" — meaning you're 100% liable for removal costs that can range from $350 to $5,000 per tree.
            </p>
          </div>
          
          <p className="text-lg leading-relaxed text-amber-900 mb-4">
            If you know a tree is compromised but don't remove it, you may be found negligent and liable for neighbor damage too.
          </p>
          
          <div className="bg-amber-900 text-amber-50 p-4 rounded-lg">
            <p className="text-lg font-semibold">
              The guide reveals which legal documents shield you from becoming responsible for someone else's mistakes, medical bills, and permit violations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VersionBInfoBlock;
