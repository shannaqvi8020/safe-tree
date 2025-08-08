
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, ArrowRight, ArrowLeft } from "lucide-react";
import { useState } from "react";

interface LeadFormProps {
  title?: string;
  subtitle?: string;
  buttonText: string;
  onSubmit?: (formData: any) => void;
  className?: string;
}

const LeadForm = ({ 
  title = "Get Your Free Quote", 
  subtitle = "Call us at (434) 555-TREE for emergencies or fill out the form below",
  buttonText,
  onSubmit,
  className = ""
}: LeadFormProps) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "VA",
    zipCode: "",
    workDescription: "",
    propertyType: "",
    timeline: ""
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const validateStep1 = () => {
    const newErrors: {[key: string]: string} = {};
    
    if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[\d\s\-\(\)]+$/.test(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors: {[key: string]: string} = {};
    
    if (!formData.address.trim()) newErrors.address = "Property address is required";
    if (!formData.city.trim()) newErrors.city = "City is required";
    if (!formData.zipCode.trim()) newErrors.zipCode = "ZIP code is required";
    if (!formData.workDescription.trim()) newErrors.workDescription = "Please describe your tree service needs";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (validateStep1()) {
      setCurrentStep(2);
    }
  };

  const handlePrevStep = () => {
    setCurrentStep(1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateStep2()) return;
    
    setIsSubmitting(true);
    
    console.log("Lead form submitted:", formData);
    
    try {
      const response = await fetch('https://formspree.io/f/mwpbyvnp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          _subject: `New Tree Service Lead from ${formData.firstName} ${formData.lastName}`,
          _replyto: formData.email,
        }),
      });

      if (response.ok) {
        if (onSubmit) {
          onSubmit(formData);
        }
        
        // Reset form
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          address: "",
          city: "",
          state: "VA",
          zipCode: "",
          workDescription: "",
          propertyType: "",
          timeline: ""
        });
        setCurrentStep(1);
      } else {
        throw new Error('Form submission failed');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      alert("There was an error submitting your form. Please try again or call us directly at (434) 555-TREE.");
    }
    
    setIsSubmitting(false);
  };

  return (
    <div className={`bg-white rounded-lg p-8 shadow-2xl ${className}`}>
      <div className="flex items-center justify-center gap-2 mb-2">
        <Phone className="text-green-600" size={20} />
        <h3 className="text-2xl font-bold text-slate-800 text-center">
          {title}
        </h3>
      </div>
      <p className="text-slate-600 mb-6 text-sm text-center">
        {subtitle}
      </p>

      {/* Progress indicator */}
      <div className="flex items-center justify-center mb-6">
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
            currentStep >= 1 ? 'bg-green-600 text-white' : 'bg-slate-200 text-slate-600'
          }`}>
            1
          </div>
          <div className={`w-8 h-1 ${currentStep >= 2 ? 'bg-green-600' : 'bg-slate-200'}`}></div>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
            currentStep >= 2 ? 'bg-green-600 text-white' : 'bg-slate-200 text-slate-600'
          }`}>
            2
          </div>
        </div>
      </div>
      
      <form onSubmit={currentStep === 1 ? (e) => { e.preventDefault(); handleNextStep(); } : handleSubmit} className="space-y-4">
        {currentStep === 1 && (
          <>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1 text-left">First Name *</label>
                <Input
                  type="text"
                  name="firstName"
                  placeholder="John"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className={`border-slate-300 focus:border-slate-500 text-slate-800 ${errors.firstName ? 'border-red-500' : ''}`}
                />
                {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1 text-left">Last Name *</label>
                <Input
                  type="text"
                  name="lastName"
                  placeholder="Doe"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className={`border-slate-300 focus:border-slate-500 text-slate-800 ${errors.lastName ? 'border-red-500' : ''}`}
                />
                {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1 text-left">Email Address *</label>
              <Input
                type="email"
                name="email"
                placeholder="john@example.com"
                value={formData.email}
                onChange={handleInputChange}
                className={`border-slate-300 focus:border-slate-500 text-slate-800 ${errors.email ? 'border-red-500' : ''}`}
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1 text-left">Phone Number *</label>
              <Input
                type="tel"
                name="phone"
                placeholder="(434) 555-0123"
                value={formData.phone}
                onChange={handleInputChange}
                className={`border-slate-300 focus:border-slate-500 text-slate-800 ${errors.phone ? 'border-red-500' : ''}`}
              />
              {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
            </div>

            <Button 
              type="submit"
              size="lg" 
              className="w-full bg-slate-800 hover:bg-slate-900 text-white font-bold text-lg py-4 rounded-lg shadow-lg transform hover:scale-105 transition-all"
            >
              Continue <ArrowRight size={16} className="ml-2" />
            </Button>
          </>
        )}

        {currentStep === 2 && (
          <>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1 text-left">Property Address *</label>
              <Input
                type="text"
                name="address"
                placeholder="123 Main Street"
                value={formData.address}
                onChange={handleInputChange}
                className={`border-slate-300 focus:border-slate-500 text-slate-800 ${errors.address ? 'border-red-500' : ''}`}
              />
              {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
            </div>
            
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1 text-left">City *</label>
                <Input
                  type="text"
                  name="city"
                  placeholder="Charlottesville"
                  value={formData.city}
                  onChange={handleInputChange}
                  className={`border-slate-300 focus:border-slate-500 text-slate-800 ${errors.city ? 'border-red-500' : ''}`}
                />
                {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1 text-left">State</label>
                <Input
                  type="text"
                  name="state"
                  value="VA"
                  readOnly
                  className="border-slate-300 bg-slate-50 text-slate-800"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1 text-left">ZIP Code *</label>
                <Input
                  type="text"
                  name="zipCode"
                  placeholder="22901"
                  value={formData.zipCode}
                  onChange={handleInputChange}
                  className={`border-slate-300 focus:border-slate-500 text-slate-800 ${errors.zipCode ? 'border-red-500' : ''}`}
                />
                {errors.zipCode && <p className="text-red-500 text-xs mt-1">{errors.zipCode}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1 text-left">Property Type</label>
              <select
                name="propertyType"
                value={formData.propertyType}
                onChange={handleInputChange}
                className="w-full h-10 px-3 py-2 border border-slate-300 rounded-md focus:border-slate-500 focus:outline-none text-slate-800"
              >
                <option value="">Select property type</option>
                <option value="residential">Residential</option>
                <option value="commercial">Commercial</option>
                <option value="municipal">Municipal</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1 text-left">Project Timeline</label>
              <select
                name="timeline"
                value={formData.timeline}
                onChange={handleInputChange}
                className="w-full h-10 px-3 py-2 border border-slate-300 rounded-md focus:border-slate-500 focus:outline-none text-slate-800"
              >
                <option value="">Select timeline</option>
                <option value="asap">ASAP</option>
                <option value="1-2weeks">1-2 weeks</option>
                <option value="1month">Within 1 month</option>
                <option value="3months">Within 3 months</option>
                <option value="planning">Still planning</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1 text-left">Describe Your Tree Service Needs *</label>
              <Textarea
                name="workDescription"
                placeholder="Please describe the tree work you need (removal, trimming, pruning, etc.)"
                value={formData.workDescription}
                onChange={handleInputChange}
                className={`border-slate-300 focus:border-slate-500 text-slate-800 min-h-[100px] ${errors.workDescription ? 'border-red-500' : ''}`}
              />
              {errors.workDescription && <p className="text-red-500 text-xs mt-1">{errors.workDescription}</p>}
            </div>

            <div className="flex gap-3">
              <Button 
                type="button"
                onClick={handlePrevStep}
                variant="outline"
                size="lg" 
                className="flex-1 border-slate-300 text-slate-700 hover:bg-slate-50 font-bold text-lg py-4"
              >
                <ArrowLeft size={16} className="mr-2" /> Back
              </Button>
              
              <Button 
                type="submit"
                size="lg" 
                disabled={isSubmitting}
                className="flex-1 bg-slate-800 hover:bg-slate-900 text-white font-bold text-lg py-4 rounded-lg shadow-lg transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isSubmitting ? 'Submitting...' : buttonText}
              </Button>
            </div>
          </>
        )}
      </form>
      
      <p className="text-xs text-slate-500 mt-3 text-center">
        We'll connect you with licensed, insured professionals. No spam, just quality referrals.
      </p>
    </div>
  );
};

export default LeadForm;
