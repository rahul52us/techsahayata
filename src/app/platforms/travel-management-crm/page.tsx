import type { Metadata } from "next";
import { buildPageMetadata } from "../../components/utils/seo";
import TravelCRMArchitecture from "../../components/Products/TravelCRM/TravelCRMArchitecture";
import TravelCRMFaqAndCta from "../../components/Products/TravelCRM/TravelCRMFaqAndCta";
import TravelCRMFlow from "../../components/Products/TravelCRM/TravelCRMFlow";
import TravelCRMHero from "../../components/Products/TravelCRM/TravelCRMHero";
import TravelCRMPlatformTabs from "../../components/Products/TravelCRM/TravelCRMPlatformTabs";
import TravelCRMProblemSolution from "../../components/Products/TravelCRM/TravelCRMProblemSolution";
import TravelCRMSubNav from "../../components/Products/TravelCRM/TravelCRMSubNav";
import TravelCRMTeams from "../../components/Products/TravelCRM/TravelCRMTeams";

export const metadata: Metadata = buildPageMetadata({
  title: "TravelCRM | Travel Agency CRM & Itinerary Management | TechSahayata",
  description:
    "Manage travel enquiries, lead stages, hotels, sightseeing, packages, quotations, and itinerary PDFs in one travel CRM.",
  path: "/platforms/travel-management-crm",
  keywords: ["TravelCRM", "Travel Agency CRM", "Itinerary Management", "Travel Quotations", "TechSahayata"],
});

export default function TravelCRMPage() {
  return (
    <main className="vendorflow-page travelcrm-page w-full overflow-x-clip overscroll-x-none bg-white text-slate-900">
      <TravelCRMHero />
      <TravelCRMSubNav />
      <TravelCRMProblemSolution />
      <TravelCRMFlow />
      <TravelCRMPlatformTabs />
      <TravelCRMTeams />
      <TravelCRMArchitecture />
      <TravelCRMFaqAndCta />
    </main>
  );
}
