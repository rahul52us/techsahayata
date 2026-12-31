import type { Metadata } from "next";
import { buildPageMetadata } from "../../components/utils/seo";
import SchoolManagementArchitecture from "../../components/Products/SchoolManagement/SchoolManagementArchitecture";
import SchoolManagementFaqAndCta from "../../components/Products/SchoolManagement/SchoolManagementFaqAndCta";
import SchoolManagementFlow from "../../components/Products/SchoolManagement/SchoolManagementFlow";
import SchoolManagementHero from "../../components/Products/SchoolManagement/SchoolManagementHero";
import SchoolManagementPlatformTabs from "../../components/Products/SchoolManagement/SchoolManagementPlatformTabs";
import SchoolManagementProblemSolution from "../../components/Products/SchoolManagement/SchoolManagementProblemSolution";
import SchoolManagementSubNav from "../../components/Products/SchoolManagement/SchoolManagementSubNav";
import SchoolManagementTeams from "../../components/Products/SchoolManagement/SchoolManagementTeams";

export const metadata: Metadata = buildPageMetadata({
  title: "School Management System | School ERP | TechSahayata",
  description:
    "Explore a connected school ERP for admissions, student records, fees, academics, staff, and multi-school administration.",
  path: "/platforms/school-management-system",
  keywords: ["School Management System", "School ERP", "Admissions", "Fee Management", "TechSahayata"],
});

export default function SchoolManagementSystemPage() {
  return (
    <main className="vendorflow-page school-management-page w-full overflow-x-clip overscroll-x-none bg-white text-slate-900">
      <SchoolManagementHero />
      <SchoolManagementSubNav />
      <SchoolManagementProblemSolution />
      <SchoolManagementFlow />
      <SchoolManagementPlatformTabs />
      <SchoolManagementTeams />
      <SchoolManagementArchitecture />
      <SchoolManagementFaqAndCta />
    </main>
  );
}
