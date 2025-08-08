
// Page Variant C – Safe Tree Guide – Neighborhood Warning Version
import AdvertorialHeader from "@/components/AdvertorialHeader";
import StorySection1 from "@/components/StorySection1";
import StorySection2 from "@/components/StorySection2";
import StorySection3 from "@/components/StorySection3";
import StoryInfoBlock from "@/components/StoryInfoBlock";
import StorySection4 from "@/components/StorySection4";
import StorySection5 from "@/components/StorySection5";
import GuideDownloadForm from "@/components/GuideDownloadForm";
import AdvertorialFooter from "@/components/AdvertorialFooter";

const Index = () => {
  console.log('Index page rendering');
  
  return (
    <div className="min-h-screen bg-white">
      <AdvertorialHeader />
      <StorySection1 />
      <StorySection2 />
      <StorySection3 />
      <StoryInfoBlock />
      <StorySection4 />
      <StorySection5 />
      <GuideDownloadForm />
      <AdvertorialFooter />
    </div>
  );
};

export default Index;
