import React from "react";
import { useForm } from "@/contexts/FormContext";

const VersionASection4 = () => {
  const { triggerForm } = useForm();

  const handleLinkClick = (e: React.MouseEvent) => {
    e.preventDefault();
    triggerForm();
  };

  return (
    <section className="py-4 md:py-6 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
            If She'd Asked These Questions First...
          </h2>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">
            After talking to Deborah and dozens of other homeowners who'd been burned by bad tree services, I put together a{" "}
            <a 
              href="#" 
              onClick={handleLinkClick}
              className="text-blue-600 underline hover:text-blue-800 hover:no-underline transition-colors cursor-pointer"
            >
              simple checklist
            </a>.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">
            It's not complicated. It's not long. But it{" "}
            <a 
              href="#" 
              onClick={handleLinkClick}
              className="text-blue-600 underline hover:text-blue-800 hover:no-underline transition-colors cursor-pointer"
            >
              covers every single red flag
            </a>{" "}
            that cost these homeowners thousands of dollars.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">
            Things like: What specific insurance coverage to demand (and how to verify it's real). The exact permits required in Virginia for different types of tree work. Warning signs that someone is about to disappear with your deposit. How to spot fake references and doctored credentials.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">
            "If I'd had this checklist in my hand, I would have seen those guys were frauds in five minutes," Deborah told NBC-12.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">
            The checklist isn't magic. It's just basic due diligence that most people skip because they{" "}
            <a 
              href="#" 
              onClick={handleLinkClick}
              className="text-blue-600 underline hover:text-blue-800 hover:no-underline transition-colors cursor-pointer"
            >
              don't know what questions to ask
            </a>.
          </p>
        </div>
      </div>
    </section>
  );
};

export default VersionASection4;
