
// Page Variant A – Horror Story Version
import VersionAHeader from "@/components/VersionAHeader";
import VersionASection1 from "@/components/VersionASection1";
import VersionASection2 from "@/components/VersionASection2";
import VersionASection3 from "@/components/VersionASection3";
import VersionASection4 from "@/components/VersionASection4";
import VersionASection5 from "@/components/VersionASection5";
import VersionASection6 from "@/components/VersionASection6";
import VersionAForm from "@/components/VersionAForm";
import AdvertorialFooter from "@/components/AdvertorialFooter";

const VersionA = () => {
  console.log('VersionA page rendering');
  
  return (
    <div className="min-h-screen bg-white">
      <VersionAHeader />
      <VersionASection1 />
      <VersionASection2 />
      <VersionASection3 />
      <VersionASection4 />
      <VersionASection5 />
      <VersionASection6 />
      <VersionAForm />
      <AdvertorialFooter />
    </div>
  );
};

export default VersionA;
