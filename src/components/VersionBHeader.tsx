
import PerformantImage from "@/components/ui/PerformantImage";

// Page Variant B – Legal Liability Warning Version
const VersionBHeader = () => {
  return <header className="bg-white py-4 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 leading-tight mb-4">
          Don't Let a Tree Job Turn Into a Lawsuit
        </h1>
        
        {/* 1️⃣ Police scene image - immediately after H1 headline */}
        <div className="mb-6">
          <PerformantImage
            src="/lovable-uploads/778c6236-825f-44e5-954c-c6be57a06857.png"
            alt="Police officers stand near a tree service truck after a crane tipped over and destroyed a house during tree removal."
            className="w-full max-w-lg mx-auto rounded-lg shadow-lg border border-slate-200 object-cover hero-image"
            width={600}
            height={400}
            mobileWidth={400}
            mobileHeight={267}
            priority={true}
          />
        </div>
        
        <p className="text-lg md:text-xl text-slate-600 font-medium mb-8">
          "We had no idea we'd be the ones held responsible."
        </p>
      </div>
    </header>;
};
export default VersionBHeader;
