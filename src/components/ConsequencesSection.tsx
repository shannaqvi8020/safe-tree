import { FileX, Home, TreePine, AlertCircle } from "lucide-react";
import PerformantImage from "@/components/ui/PerformantImage";
import { useState } from "react";

const ConsequencesSection = () => {
  const [activeTab, setActiveTab] = useState('injury');

  const consequences = {
    injury: {
      icon: AlertCircle,
      title: "When Someone Gets Hurt",
      subtitle: "He brings a buddy. No insurance. Just a handshake and a saw. Then someone falls.",
      costs: ["The ambulance ride", "The surgery", "The rehab", "The lost wages"],
      note: "In Virginia, you could be considered the employer if they aren't properly covered. And the courts don't care if you 'didn't know.'",
      image: "/lovable-uploads/4801dbe4-8cc8-4efa-8e02-401d09e609da.png",
      imageAlt: "Tree worker injured on the ground with ladder fallen, showing liability scenario with 'He Fell. Now You're Liable' message"
    },
    property: {
      icon: Home,
      title: "Property Damage Claims Denied", 
      subtitle: "They drop a branch. They crack your roof. You assume insurance covers it — until your claim gets denied.",
      costs: ["Roof repairs out of pocket", "Fence replacement costs", "Neighbor relationship damage", "No one answering the phone"],
      note: "No license. No liability coverage. No backup. And no one's answering the phone now.",
      image: "/lovable-uploads/e5a19288-2857-4f98-8bff-465a667e4a97.png",
      imageAlt: "Two tree jobs showing contrasting outcomes - one left damage to fence, the other completed professionally"
    },
    trees: {
      icon: TreePine,
      title: "Bad Cuts Kill Trees Slowly",
      subtitle: "You won't see it right away. But improper cuts create wounds that never heal, inviting disease and decay.",
      costs: ["Leaves start dropping within months", "Branches die back from bad cuts", "Disease spreads through the tree", "Complete removal needed in 2-3 years"],
      note: "A $500 trim job becomes a $3,000 removal when the tree slowly dies from improper cuts.",
      image: "/lovable-uploads/afac21ea-41d4-4c02-9aa2-023289beabae.png",
      imageAlt: "Damaged tree trunk showing years of decay from improper cutting, with text 'The damage took years to show. One bad cut. No cleanup. No treatment. Now the tree's dying slowly—and there's no reversing it.'"
    },
    permits: {
      icon: FileX,
      title: "City Fines and Legal Issues",
      subtitle: "They skipped the permit. You trusted them. Now your name is on the fine.",
      costs: ["Permit violation fines", "Protected species penalties", "Stop-work orders", "Legal compliance costs"],
      note: "Trees over 15\" often need permits. Some species are protected. Jobs over $1,000 require licensed contractors.",
      image: "/lovable-uploads/41157a75-53e4-411c-8484-92e91f0627ee.png",
      imageAlt: "Legal documents including violation notice, citation, stop work order and permit application with text 'They skipped the permit. You pay the fine. Stop-work orders. Protected tree violations. Fines in your name - all because your contractor didn't follow the rules.'"
    }
  };

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-slate-800">
            When Things Go Wrong
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Here's what "saving money" on tree work actually costs Charlottesville homeowners
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {Object.entries(consequences).map(([key, item]) => {
            const IconComponent = item.icon;
            return (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`flex items-center gap-2 px-4 py-3 rounded-lg font-semibold transition-all ${
                  activeTab === key 
                    ? 'bg-slate-800 text-white shadow-lg' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <IconComponent size={18} />
                <span className="hidden sm:inline">{item.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Tab Content */}
        <div className="bg-slate-50 rounded-2xl p-8 md:p-12 border border-slate-200">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
                {consequences[activeTab].title}
              </h3>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                {consequences[activeTab].subtitle}
              </p>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 mb-6">
                <h4 className="font-bold text-slate-800 mb-4">Now you're paying for:</h4>
                <ul className="space-y-3">
                  {consequences[activeTab].costs.map((cost, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-slate-400 rounded-full"></div>
                      <span className="text-slate-700 font-medium">{cost}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-6">
                <p className="text-slate-800 font-semibold leading-relaxed">
                  {consequences[activeTab].note}
                </p>
              </div>

              <div className="bg-slate-800 text-white rounded-xl p-6">
                <h4 className="font-bold text-white mb-4">Questions to Ask:</h4>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-amber-400 font-bold">→</span>
                    <span className="text-slate-200">"Are you fully licensed and insured?"</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-amber-400 font-bold">→</span>
                    <span className="text-slate-200">"Can I see your certificate of insurance?"</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-amber-400 font-bold">→</span>
                    <span className="text-slate-200">"Do you handle permits and compliance?"</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end">
              <div className="w-full max-w-lg">
                <PerformantImage
                  src={consequences[activeTab].image}
                  alt={consequences[activeTab].imageAlt}
                  className="w-full object-contain rounded-xl shadow-lg border-4 border-white"
                  width={600}
                  height={400}
                  mobileWidth={400}
                  mobileHeight={267}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConsequencesSection;
