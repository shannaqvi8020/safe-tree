
import { AlertTriangle, DollarSign } from "lucide-react";

const StorySection = () => {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-slate-800">
            They Show Up With a Chainsaw and a Smile
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Some even have a logo on the truck. But without asking the right questions, 
            you could end up paying for way more than tree work.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="space-y-6">
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
              <div className="flex items-start gap-4">
                <AlertTriangle className="text-slate-600 mt-1" size={24} />
                <div>
                  <h3 className="font-bold text-lg text-slate-800 mb-2">A guy falls off a ladder</h3>
                  <p className="text-slate-600">You get sued for medical bills, lost wages, and pain & suffering.</p>
                </div>
              </div>
            </div>
            
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
              <div className="flex items-start gap-4">
                <DollarSign className="text-slate-600 mt-1" size={24} />
                <div>
                  <h3 className="font-bold text-lg text-slate-800 mb-2">Insurance denies the claim</h3>
                  <p className="text-slate-600">Because they weren't licensed. Now you're paying out of pocket.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
              <div className="flex items-start gap-4">
                <AlertTriangle className="text-slate-600 mt-1" size={24} />
                <div>
                  <h3 className="font-bold text-lg text-slate-800 mb-2">The city fines you</h3>
                  <p className="text-slate-600">They cut a protected tree without permits. Your name is on the fine.</p>
                </div>
              </div>
            </div>
            
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
              <div className="flex items-start gap-4">
                <DollarSign className="text-slate-600 mt-1" size={24} />
                <div>
                  <h3 className="font-bold text-lg text-slate-800 mb-2">They ghost you</h3>
                  <p className="text-slate-600">You paid cash up front. Job's half done. Phone goes to voicemail.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-800 text-white rounded-xl p-8 text-center">
          <p className="text-xl md:text-2xl font-bold italic mb-4">
            "These aren't scare tactics. They're real stories."
          </p>
          <p className="text-lg text-slate-300">
            This guide shows you how to avoid being the next one.
          </p>
        </div>
      </div>
    </section>
  );
};

export default StorySection;
