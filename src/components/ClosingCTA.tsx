
import { Users, Shield } from "lucide-react";
import LeadForm from "./LeadForm";
import { useNavigate } from "react-router-dom";

interface ClosingCTAProps {
  headline: string;
  subheadline: string;
  ctaText: string;
}

const ClosingCTA = ({ headline, subheadline, ctaText }: ClosingCTAProps) => {
  const navigate = useNavigate();

  const handleFormSubmit = (formData: any) => {
    console.log("Bottom lead form submitted:", formData);
    // Navigate to thank you page after form submission
    navigate('/thank-you');
  };

  return (
    <section id="consultation-form" className="bg-slate-800 text-white py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
          Ready to Connect with Trusted Tree Services?
        </h2>
        <p className="text-xl mb-10 text-slate-300 max-w-3xl mx-auto leading-relaxed">
          Don't risk your property or safety with unvetted contractors. Let us connect you with licensed, insured tree service professionals in Charlottesville.
        </p>
        
        <LeadForm
          title="Get Your Free Quote Today"
          subtitle="Call us at (434) 555-TREE for emergencies or submit your information below"
          buttonText="Get Connected Now"
          onSubmit={handleFormSubmit}
          className="max-w-2xl mx-auto mb-8"
        />
        
        <div className="flex items-center justify-center gap-2 text-sm text-slate-400 mt-6">
          <Shield size={16} />
          <p>We only work with licensed, insured professionals. Your safety is our priority.</p>
        </div>
      </div>
    </section>
  );
};

export default ClosingCTA;
