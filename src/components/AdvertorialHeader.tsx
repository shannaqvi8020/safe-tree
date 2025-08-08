
import PerformantImage from "@/components/ui/PerformantImage";

// Page Variant C – Safe Tree Guide – Neighborhood Warning Version
const AdvertorialHeader = () => {
  return <header className="bg-white py-6 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 leading-tight mb-4">
          A Charlottesville Family Warns Homeowners After a Backyard Tree Job Disaster
        </h1>
        
        {/* Header damage image */}
        <div className="mb-8">
          <PerformantImage
            src="/lovable-uploads/9daf6f3c-ea64-4f7b-8ba0-89ad40edd562.png"
            alt="Shocked homeowners standing at their kitchen window, staring out at a botched tree removal with visible property damage."
            className="w-full max-w-2xl mx-auto rounded-lg shadow-lg border border-slate-200 object-cover hero-image"
            width={800}
            height={600}
            mobileWidth={400}
            mobileHeight={300}
            priority={true}
          />
        </div>
        
        <p className="text-lg md:text-xl text-slate-600 font-medium italic">
          "We thought it was just a routine neighbor tree removal. We were wrong."
        </p>
      </div>
    </header>;
};
export default AdvertorialHeader;
