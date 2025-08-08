
import { CheckCircle2 } from "lucide-react";

const SafetyChecklist = () => {
  return (
    <div className="bg-white/95 rounded-lg p-6 shadow-xl">
      <div className="flex items-center justify-center gap-2 mb-4">
        <CheckCircle2 className="text-green-600" size={24} />
        <h3 className="text-xl font-bold text-slate-800 text-center">
          FREE 7-Point Safety Checklist
        </h3>
      </div>
      <p className="text-center text-slate-600 mb-4 text-sm">No email required - Use this now!</p>
      <div className="text-left text-slate-700 space-y-2 text-sm">
        <div className="flex items-start gap-2">
          <span className="font-semibold text-slate-800">1.</span>
          <span>Ask: "Do you carry workers' comp insurance?"</span>
        </div>
        <div className="flex items-start gap-2">
          <span className="font-semibold text-slate-800">2.</span>
          <span>Request: "Can I see your Certificate of Insurance (COI)?"</span>
        </div>
        <div className="flex items-start gap-2">
          <span className="font-semibold text-slate-800">3.</span>
          <span>Verify: "Are you fully insured for liability?"</span>
        </div>
        <div className="flex items-start gap-2">
          <span className="font-semibold text-slate-800">4.</span>
          <span>Check: "Are you ISA certified arborists?"</span>
        </div>
        <div className="flex items-start gap-2">
          <span className="font-semibold text-slate-800">5.</span>
          <span>Confirm: "Do you follow ANSI pruning standards?"</span>
        </div>
        <div className="flex items-start gap-2">
          <span className="font-semibold text-slate-800">6.</span>
          <span>Get: "Written proof of proper permitting"</span>
        </div>
        <div className="flex items-start gap-2">
          <span className="font-semibold text-slate-800">7.</span>
          <span>Require: "A detailed written contract with cleanup plan"</span>
        </div>
      </div>
    </div>
  );
};

export default SafetyChecklist;
