
import PerformantImage from "@/components/ui/PerformantImage";

const StorySection2 = () => {
  return <section className="py-6 px-4 bg-slate-50">
      <div className="max-w-4xl mx-auto">
        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">
            "It Went From Annoyance to a $7,600 Headache."
          </h2>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-6">
            At first, we thought their insurance would cover the damage. But then we learned they weren't insured.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-6">
            Our homeowners policy didn't apply either. We didn't hire them—so we were on our own.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-6">
            The costs added up fast:
          </p>
          
          <ul className="text-lg leading-relaxed text-slate-700 mb-6 pl-6">
            <li className="mb-2">Fence repairs: <strong>$2,600</strong></li>
            <li className="mb-2">Fire pit replacement: <strong>$1,800</strong></li>
            <li className="mb-2">Garden regrading & soil replacement: <strong>$3,200</strong></li>
          </ul>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-6 font-semibold">
            Total out-of-pocket: nearly $7,600
          </p>
          
          {/* Cost stress image */}
          <div className="mb-8">
            <PerformantImage
              src="/lovable-uploads/19e16b3f-c42e-4f17-a6c0-bf77b47d87d6.png"
              alt="A middle-aged couple at their kitchen table reviewing unexpected repair bills and insurance denial letters."
              className="w-full max-w-2xl mx-auto rounded-lg shadow-lg border border-slate-200 object-cover"
              width={800}
              height={600}
              mobileWidth={400}
              mobileHeight={300}
            />
          </div>
        </div>
      </div>
    </section>;
};
export default StorySection2;
