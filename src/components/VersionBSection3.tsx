
import React from 'react';
import { useForm } from '@/contexts/FormContext';

const VersionBSection3 = () => {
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
            "Turns Out, This Happens More Than You'd Think."
          </h2>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">
            After the ordeal, the couple started asking around.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">
            Neighbors. Friends. Online forums.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-6">
            The stories were alarmingly similar.
          </p>
          
          <div className="bg-white border border-blue-200 rounded-lg p-6 space-y-4 my-8">
            <div className="flex items-start gap-3">
              <span className="text-blue-600 font-bold text-lg">–</span>
              <p className="text-slate-700 leading-relaxed">One couple spent $3,500 on electrical repairs after an uninsured crew dropped a tree on power lines.</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-blue-600 font-bold text-lg">–</span>
              <p className="text-slate-700 leading-relaxed">A homeowner paid out of pocket for a neighbor's roof after a botched drop caused major damage.</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-blue-600 font-bold text-lg">–</span>
              <p className="text-slate-700 leading-relaxed">Another family faced a lawsuit when a worker fell and broke his wrist — because he wasn't covered and their policy didn't apply.</p>
            </div>
          </div>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4 font-semibold">
            Every story followed the same pattern:
          </p>
          
          <ul className="text-lg leading-relaxed text-slate-700 mb-6 space-y-2 list-disc list-outside pl-6">
            <li>No license.</li>
            <li>No proper insurance.</li>
            <li>No protection for the homeowner.</li>
          </ul>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">
            This isn't rare.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700">
            It's just something no one warns you about — until it's too late. Get the warning guide here.
          </p>
        </div>
      </div>
    </section>
  );
};

export default VersionBSection3;
