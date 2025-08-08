
// Page Variant B – Safe Tree Guide – Legal Liability Warning Version
import VersionBHeader from "@/components/VersionBHeader";
import VersionBSection1 from "@/components/VersionBSection1";
import VersionBSection2 from "@/components/VersionBSection2";
import VersionBInfoBlock from "@/components/VersionBInfoBlock";
import VersionBSection3 from "@/components/VersionBSection3";
import VersionBSection4 from "@/components/VersionBSection4";
import VersionBSection5 from "@/components/VersionBSection5";
import VersionBOptinForm from "@/components/VersionBOptinForm";
import VersionBSection6 from "@/components/VersionBSection6";
import AdvertorialFooter from "@/components/AdvertorialFooter";
// FormProvider is now in App.tsx

const VersionB = () => {
  console.log('VersionB page rendering');
  
  return (
    <div className="min-h-screen bg-white">
      <VersionBHeader />
      <VersionBSection1 />
      <VersionBSection2 />
      <VersionBInfoBlock />
      <VersionBSection3 />
      <VersionBSection4 />
      <VersionBSection5 />
      <VersionBOptinForm />
      <VersionBSection6 />
      <AdvertorialFooter />
    </div>
  );
};

export default VersionB;
