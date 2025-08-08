
import React from 'react';
import PerformantImage from "@/components/ui/PerformantImage";
import { useForm } from '@/contexts/FormContext';

const VersionBSection1 = () => {
  const { triggerForm } = useForm();

  const handleLinkClick = (e: React.MouseEvent) => {
    e.preventDefault();
    triggerForm();
  };

  return <section className="py-4 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">
            "We Had No Idea We'd Be the Ones Held Responsible."
          </h2>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">
            The job wasn't complicated — just removing a large tree near an investment property.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">
            The crew arrived with a crane, promising they'd make quick work of it.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">
            The homeowners paid a partial deposit and felt confident they'd hired professionals.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">
            Then disaster struck.
          </p>
          
          {/* 2️⃣ Contractor image placeholder - after crane arrival description */}
          <div className="mb-8">
            <PerformantImage
              src="/lovable-uploads/c45a7690-703e-42bb-a9b3-d6d8f8df5953.png"
              alt="Tree service crew with crane equipment preparing to remove a large tree near residential property."
              className="w-full max-w-lg mx-auto rounded-lg shadow-lg border border-slate-200 object-cover"
              width={600}
              height={400}
              mobileWidth={400}
              mobileHeight={267}
            />
          </div>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">
            During the removal, the crane tipped and came crashing down — flattening the front porch of the house.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">
            Completely uninhabitable.
          </p>
          
          <blockquote className="text-xl md:text-2xl font-bold text-slate-800 italic border-l-4 border-blue-400 pl-6 md:pl-8 py-4 bg-blue-50 rounded-r-lg my-6">
            "They destroyed our house — and then demanded payment."
          </blockquote>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">
            The homeowners were in shock. Not only had the tree company destroyed their property, but they also sent a bill requesting partial payment for the job.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-4">
            "They said they still had to pay their employees for the work," the homeowner later explained.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700">
            Get the guide to avoid this nightmare.
          </p>
        </div>
      </div>
    </section>;
};
export default VersionBSection1;
