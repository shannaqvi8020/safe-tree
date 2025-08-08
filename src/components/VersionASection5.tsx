import React from "react";
import { useForm } from "@/contexts/FormContext";

const VersionASection5 = () => {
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
            If You're Even Thinking About Tree Work...
          </h2>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">
            Don't be Sarah. Don't be Mike, Jennifer, or David.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">
            <a href="#" onClick={handleLinkClick} className="text-blue-600 underline hover:text-blue-800 hover:no-underline transition-colors cursor-pointer">
              Download the checklist now
            </a>, before you need it. Print it out. Keep it handy. Use it every single time you're considering any kind of tree work, no matter how small.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">
            Because the few minutes it takes to run through this checklist could{" "}
            <a href="#" onClick={handleLinkClick} className="text-blue-600 underline hover:text-blue-800 hover:no-underline transition-colors cursor-pointer">
              save you thousands of dollars
            </a>{" "}
            and months of legal headaches.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">I'm not selling anything. I don't run a tree service business. I just got tired of hearing the same horror stories over and over again from homeowners who thought they were being smart by trying to save a few bucks.</p>
        </div>
      </div>
    </section>;
};

export default VersionASection5;
