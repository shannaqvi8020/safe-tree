
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { scrollToElement } from "../utils/scrollUtils";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleCtaClick = () => {
    scrollToElement('consultation-form');
  };

  const faqs = [
    {
      question: "Do I really need a permit just to remove a tree from my own property?",
      answer: "Most homeowners are surprised to learn that yes, you often do need a permit. In Charlottesville, if your tree is 15 inches in diameter (about the size of a large dinner plate) or bigger, you'll need city approval before cutting it down. This also applies to any tree along the street, regardless of size, and especially large 'Specimen Trees' that are 24+ inches across. The city takes this seriously - violations can cost you $1,000 per tree, plus you'll have to pay to plant expensive replacement trees that can run $10,000+ for large specimens. It's based on the Tree Protection Ordinance (Sec. 34-1281), and they don't make exceptions for 'I didn't know.'"
    },
    {
      question: "What's the worst that could happen if I hire someone cheap who isn't licensed?",
      answer: "Here's a scary reality: if you hire an unlicensed contractor and someone gets hurt on your property, Virginia law might consider YOU their employer. That means if a worker falls and breaks their back, you could be on the hook for hundreds of thousands in medical bills and lawsuits - even if they told you they had insurance. Tree work accidents often result in $100,000-$500,000+ injury claims, and your homeowner's insurance will likely deny coverage if they discover you knowingly hired unlicensed workers. Virginia requires all tree contractors to carry at least $300,000 in liability coverage and workers' comp. The 'cheap' option can end up costing you your house."
    },
    {
      question: "How can I tell if a tree contractor is actually legitimate?",
      answer: "Don't just take their word for it - here's how to verify: First, check Virginia's DPOR website to confirm their contractor license (they need Class A for big jobs over $120K, Class B for $10K-$120K, or Class C for smaller work). Next, demand to see current insurance certificates showing at least $300,000 general liability and workers' comp coverage - and make sure the insurance company has an A- rating or better. If they're working near power lines, they should be Dominion Energy certified. Pro tip: legitimate contractors will provide all this documentation upfront without pushback. If they hesitate or make excuses, that's your red flag to walk away."
    },
    {
      question: "What insurance do tree companies actually need to have?",
      answer: "Every legitimate tree service in Virginia must carry three types of coverage: General liability insurance (minimum $300,000, though most reputable companies carry $1-2 million), workers' compensation for every single employee (no exceptions for 'independent contractors' or family members), and commercial auto insurance if they're driving to your property. When they provide certificates, make sure you're listed as 'additional insured' and that there's a 30-day cancellation notice clause. Without proper coverage, you become personally responsible for any accidents, injuries to workers, or damage to your neighbor's property. Don't risk it."
    },
    {
      question: "Can the city really fine me for tree work I didn't know required permits?",
      answer: "Unfortunately, yes - and they do it regularly. Charlottesville's code enforcement doesn't care if you 'didn't know' about the permit requirement. Recent cases show homeowners getting hit with $500-$1,000 fines per violation, plus being forced to plant replacement trees that cost $300-800 per inch of the original tree's diameter. So that 20-inch oak you cut down could cost you $6,000-16,000 in replacement costs alone. Worse yet, they can issue stop-work orders that halt all your property improvements until you fix the violation, and these violations can show up on title searches and delay home sales. Any licensed contractor should know these requirements and handle permits as part of their service."
    },
    {
      question: "Are certain types of trees more protected than others in Charlottesville?",
      answer: "Absolutely, and some have serious federal protection too. Charlottesville designates 'Heritage Trees' - these are typically 30+ inches in diameter (36+ for Tulip Poplars and White Oaks) and include species like White Oak, Red Oak, Black Oak, American Beech, Sugar Maple, and Tulip Poplar. All American Elms are protected regardless of size because they're so rare now. If your tree is near a stream or wetland, you might be dealing with federal Resource Protection Areas where removal could trigger EPA violations with fines up to $25,000 per day on top of city penalties. The Urban Forester can also designate any tree as a 'Specimen Tree' requiring special approval. Bottom line: have a professional assess what you're dealing with before making any decisions."
    },
    {
      question: "Is it really that much more expensive to hire a licensed professional?",
      answer: "Here's the math that might surprise you: licensed professionals typically charge 20-40% more upfront, but consider what the 'cheap' option actually costs. If unlicensed work kills your tree, you're looking at $3,000-8,000 for removal and replacement. Permit violations average $1,000-5,000 in fines plus mandatory replacements. If someone gets hurt, injury lawsuits in Virginia tree work cases average $200,000-500,000. Property damage claims often exceed the original job cost, and insurance won't cover damage from unpermitted work. So that $500 'deal' versus an $800 licensed job could easily cost you $15,000+ when things go wrong. The licensed professional is actually the bargain."
    },
    {
      question: "What if I have a tree that's genuinely dangerous and needs immediate removal?",
      answer: "If you have a true emergency - like a tree that's actively falling, has a split trunk, or poses an immediate threat to your home - Charlottesville does allow emergency removal without permits. But you must notify the Urban Forester within 48 hours and provide photo documentation of the hazard. Here's the catch: emergency work still requires licensed, insured contractors because your insurance won't cover damages from unlicensed emergency work. Many licensed companies offer same-day emergency assessments. If the tree is near power lines, call Dominion Energy first (1-866-DOM-HELP). Document everything with photos - insurance companies frequently challenge emergency removal claims, and you'll need proof the danger was real."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 px-4 bg-slate-50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-800">
            Charlottesville Tree Work: What You Need to Know
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Real answers to the questions homeowners ask us most - with the local regulations and liability facts you need to protect yourself.
          </p>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full text-left p-6 flex justify-between items-center hover:bg-slate-50 transition-colors"
              >
                <h3 className="text-lg font-semibold text-slate-800 pr-4">
                  {faq.question}
                </h3>
                {openIndex === index ? (
                  <ChevronUp className="text-slate-600 flex-shrink-0" size={20} />
                ) : (
                  <ChevronDown className="text-slate-600 flex-shrink-0" size={20} />
                )}
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-6">
                  <p className="text-slate-700 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-slate-600 mb-6">
            Have specific questions about your tree situation? Our licensed professionals provide free consultations.
          </p>
          <button 
            onClick={handleCtaClick}
            className="bg-slate-800 hover:bg-slate-900 text-white font-bold py-4 px-8 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            Get Your Free Consultation
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
