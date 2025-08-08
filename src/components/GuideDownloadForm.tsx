
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Download } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// Page Variant C – Safe Tree Guide – Neighborhood Warning Version
const GuideDownloadForm = () => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    zipCode: "",
    utm_source: "",
    utm_medium: "",
    utm_campaign: "",
    utm_content: "",
    utm_term: "",
    fbclid: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{
    [key: string]: string;
  }>({});
  const navigate = useNavigate();
  
  // Populate UTM and tracking parameters from URL
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const utmData = {
      utm_source: urlParams.get('utm_source') || '',
      utm_medium: urlParams.get('utm_medium') || '',
      utm_campaign: urlParams.get('utm_campaign') || '',
      utm_content: urlParams.get('utm_content') || '',
      utm_term: urlParams.get('utm_term') || '',
      fbclid: urlParams.get('fbclid') || ''
    };
    
    setFormData(prev => ({ ...prev, ...utmData }));
  }, []);
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {
      name,
      value
    } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  };
  
  const validateForm = () => {
    const newErrors: {
      [key: string]: string;
    } = {};
    if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true);
    try {
      const response = await fetch('https://formspree.io/f/mwpbyvnp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...formData,
          _subject: `Version C - Neighborhood Warning - Tree Service Guide Download - ${formData.firstName} ${formData.lastName}`,
          _replyto: formData.email,
          guide_request: true,
          page_variant: "Version C - Neighborhood Warning",
          advertorial_version: "C"
        })
      });
      if (response.ok) {
        navigate('/thank-you');
      } else {
        throw new Error('Form submission failed');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      alert("There was an error. Please try again or refresh the page.");
    }
    setIsSubmitting(false);
  };
  
  if (!showForm) {
    return <section className="py-12 px-4 bg-amber-50">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl p-8 shadow-xl border border-amber-200">
            <div className="text-center">
              <Download className="mx-auto text-amber-600 mb-4" size={48} />
              <h3 className="text-3xl font-bold text-slate-800 mb-4">
                Get Your Free Tree Service Guide
              </h3>
              <p className="text-lg text-slate-600 mb-8">
                The complete homeowner's guide for hiring tree services safely and avoiding costly disasters.
              </p>
              
              <Button onClick={() => setShowForm(true)} size="lg" className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold text-xl py-4 rounded-lg shadow-lg transform hover:scale-105 transition-all">
                Get Your Free Tree Service Guide
              </Button>
              
              
            </div>
          </div>
        </div>
      </section>;
  }
  
  return <section className="py-12 px-4 bg-amber-50">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl p-8 shadow-xl border border-amber-200 animate-in slide-in-from-top-4 duration-300">
          <div className="text-center mb-8">
            <Download className="mx-auto text-amber-600 mb-4" size={48} />
            <h3 className="text-3xl font-bold text-slate-800 mb-4">
              Get Your Free Tree Service Guide
            </h3>
            <p className="text-lg text-slate-600">
              The complete homeowner's guide for hiring tree services safely and avoiding costly disasters.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                First Name *
              </label>
              <Input type="text" name="firstName" placeholder="Your first name" value={formData.firstName} onChange={handleInputChange} className={`text-lg py-3 ${errors.firstName ? 'border-red-500' : 'border-slate-300'}`} />
              {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Last Name *
              </label>
              <Input type="text" name="lastName" placeholder="Your last name" value={formData.lastName} onChange={handleInputChange} className={`text-lg py-3 ${errors.lastName ? 'border-red-500' : 'border-slate-300'}`} />
              {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Email Address *
              </label>
              <Input type="email" name="email" placeholder="your@email.com" value={formData.email} onChange={handleInputChange} className={`text-lg py-3 ${errors.email ? 'border-red-500' : 'border-slate-300'}`} />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                ZIP Code (Optional)
              </label>
              <Input type="text" name="zipCode" placeholder="22901" value={formData.zipCode} onChange={handleInputChange} className="text-lg py-3 border-slate-300" />
              <p className="text-xs text-slate-500 mt-1">
                For location-specific permit information
              </p>
            </div>

            {/* Hidden UTM tracking fields */}
            <input type="hidden" name="utm_source" value={formData.utm_source} />
            <input type="hidden" name="utm_medium" value={formData.utm_medium} />
            <input type="hidden" name="utm_campaign" value={formData.utm_campaign} />
            <input type="hidden" name="utm_content" value={formData.utm_content} />
            <input type="hidden" name="utm_term" value={formData.utm_term} />
            <input type="hidden" name="fbclid" value={formData.fbclid} />

            <Button type="submit" size="lg" disabled={isSubmitting} className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold text-xl py-4 rounded-lg shadow-lg transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none">
              {isSubmitting ? 'Sending Guide...' : 'Get Free Tree Service Guide'}
            </Button>
          </form>

          <p className="text-xs text-slate-500 mt-4 text-center">
            No spam, no sales calls. Just the guide that could save you thousands.
          </p>
        </div>
      </div>
    </section>;
};

export default GuideDownloadForm;
