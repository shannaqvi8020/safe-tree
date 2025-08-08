
import PerformantImage from "@/components/ui/PerformantImage";

const StorySection4 = () => {
  return <section className="py-6 px-4 bg-slate-50">
      <div className="max-w-4xl mx-auto">
        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">
            "Don't Learn This Lesson the Hard Way."
          </h2>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-6">
            After our $7,600 mistake, we spent weeks researching what we should have asked before the first branch was cut.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-6">
            We spoke to arborists, city inspectors, insurance agents, and neighbors who'd been through similar disasters. Then we compiled everything into a simple, actionable checklist.
          </p>
          
          {/* Checklist crew image */}
          <div className="mb-8">
            <PerformantImage
              src="/lovable-uploads/d7dfba55-283f-4e1c-84ec-bdcc546c00c3.png"
              alt="A professional, insured tree service crew setting up safety cones and ropes around a large oak tree as a cautious homeowner watches."
              className="w-full max-w-2xl mx-auto rounded-lg shadow-lg border border-slate-200 object-cover"
              width={800}
              height={600}
              mobileWidth={400}
              mobileHeight={300}
            />
          </div>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-6">
            It's not fancy—but it's thorough. And it works.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-6">
            Every red flag, every question to ask, every document to verify—it's all in one place.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-6">
            We've already helped dozens of Charlottesville homeowners avoid the nightmare we lived through.
          </p>
        </div>
      </div>
    </section>;
};
export default StorySection4;
