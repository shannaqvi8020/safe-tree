import React from 'react';
import PerformantImage from "@/components/ui/PerformantImage";
import { useForm } from '@/contexts/FormContext';

const VersionBSection2 = () => {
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
            "You Don't Need to Be There to Be Held Liable."
          </h2>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">
            They weren't on-site when it happened.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">
            But because they'd hired the contractor — and because his insurance was insufficient — the liability circled back to them.
          </p>
          
          {/* 3️⃣ Financial stress image placeholder - after liability description */}
          <div className="mb-8">
            <PerformantImage
              src="/lovable-uploads/78773098-962e-415b-855d-3ed618114b55.png"
              alt="Kitchen table covered with unpaid bills, credit cards, and a laptop showing an insurance claim denial."
              className="w-full max-w-lg mx-auto rounded-lg shadow-lg border border-slate-200 object-cover"
              width={600}
              height={400}
              mobileWidth={400}
              mobileHeight={267}
            />
          </div>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">
            The couple's insurance company was pulled into the mess, but because of gaps in the contractor's insurance coverage, they were warned they could still end up on the hook for repairs.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">
            Most homeowners assume their policy covers anything that happens during work.<br />
            It doesn't.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">
            If the contractor's coverage is incomplete, or if they're uninsured, your insurer can deny the claim — leaving you exposed.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">
            And if there's damage?<br />
            Or a worker gets hurt?
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4 font-semibold">
            You could be the one paying.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700">
            That's not a loophole. It's how the system works. Learn how to protect yourself.
          </p>
        </div>
      </div>
    </section>
  );
};

export default VersionBSection2;
