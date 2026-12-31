import type { Metadata } from "next";
import { buildPageMetadata } from "../../components/utils/seo";
import VendorFlowArchitectureAndStack from "../../components/Products/VendorFlow/VendorFlowArchitectureAndStack";
import VendorFlowFaqAndCta from "../../components/Products/VendorFlow/VendorFlowFaqAndCta";
import VendorFlowHero from "../../components/Products/VendorFlow/VendorFlowHero";
// import VendorFlowHowItWorks from "../../components/Products/VendorFlow/VendorFlowHowItWorks";
import VendorFlowPlatformTabs from "../../components/Products/VendorFlow/VendorFlowPlatformTabs";
import VendorFlowProblemSolution from "../../components/Products/VendorFlow/VendorFlowProblemSolution";
import VendorFlowSubNav from "../../components/Products/VendorFlow/VendorFlowSubNav";
import VendorFlowTeams from "../../components/Products/VendorFlow/VendorFlowTeams";
import VendorOnboardingFlow from "../../components/Products/VendorFlow/VendorOnboardingFlow";

export const metadata: Metadata = buildPageMetadata({
  title: "VendorFlow | Vendor Onboarding & Workflow Automation | TechSahayata",
  description:
    "Transform vendor onboarding and document approvals with configurable workflows, OCR email processing, multi-level approvals, and webhook automation.",
  path: "/platforms/vendorflow",
  keywords: ["VendorFlow", "Vendor Onboarding", "Workflow Automation", "OCR", "TechSahayata"],
});

export default function VendorFlowPage() {
  return (
    <main className="vendorflow-page w-full overflow-x-clip overscroll-x-none bg-white text-slate-900">
      <VendorFlowHero />
      <VendorFlowSubNav />
      <VendorFlowProblemSolution />
      <VendorOnboardingFlow />
      <VendorFlowPlatformTabs />
      {/* <VendorFlowHowItWorks /> */}
      <VendorFlowTeams />
      <VendorFlowArchitectureAndStack />
      <VendorFlowFaqAndCta />
    </main>
  );
}
