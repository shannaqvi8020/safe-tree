import React from "react";
import { useForm } from "@/contexts/FormContext";

const VersionASection6 = () => {
  const {
    triggerForm
  } = useForm();
  const handleLinkClick = (e: React.MouseEvent) => {
    e.preventDefault();
    triggerForm();
  };
  return <section className="py-4 md:py-6 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
            You Can't Undo a Bad Hire...
          </h2>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">
            But you can prevent one.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">Mike's roof leaked for six months while he fought with contractors and insurance companies. Jennifer's driveway still has cracks that remind her every day of her poor decision.</p>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">Neither of them can go back and make a different choice. But you can make the right choice from the start.</p>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4 font-semibold">
            <a href="#" onClick={handleLinkClick} className="text-blue-600 underline hover:text-blue-800 hover:no-underline transition-colors cursor-pointer">
              Download the guide. It's free.
            </a> It takes five minutes to read. And it could save you from becoming another victim.
          </p>
        </div>
      </div>
    </section>;
};

export default VersionASection6;
