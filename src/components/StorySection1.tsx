
import PerformantImage from "@/components/ui/PerformantImage";

const StorySection1 = () => {
  return <section className="py-6 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="prose prose-lg max-w-none">
          <p className="text-lg leading-relaxed text-slate-700 mb-6">
            Last spring, we came home to find our backyard wrecked.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-6">
            Our neighbors had hired a tree service to take down a large oak near the property line. We assumed everything was handled—permits, insurance, a professional crew.
          </p>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-6">
            But they dropped massive logs directly into our yard. The impact crushed our vegetable garden, destroyed a brand-new fire pit, and shattered multiple fence panels.
          </p>
          
          {/* Yard damage image */}
          <div className="mb-8">
            <PerformantImage
              src="/lovable-uploads/70e8e307-842a-4abd-afe4-5796496476e1.png"
              alt="A backyard littered with downed logs, a destroyed fire pit, and broken fence panels after negligent tree work."
              className="w-full max-w-2xl mx-auto rounded-lg shadow-lg border border-slate-200 object-cover"
              width={800}
              height={600}
              mobileWidth={400}
              mobileHeight={300}
            />
          </div>
          
          <p className="text-lg leading-relaxed text-slate-700 mb-6">
            The worst part? The crew claimed they "rang our doorbell" to give notice—but we weren't home.
          </p>
        </div>
      </div>
    </section>;
};
export default StorySection1;
