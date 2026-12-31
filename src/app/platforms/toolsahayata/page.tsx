import type { Metadata } from "next";
import { buildPageMetadata } from "../../components/utils/seo";
import ToolSahayataArchitectureAndStack from "../../components/Products/ToolSahayata/ToolSahayataArchitectureAndStack";
import ToolSahayataFaqAndCta from "../../components/Products/ToolSahayata/ToolSahayataFaqAndCta";
import ToolSahayataFeatureSections from "../../components/Products/ToolSahayata/ToolSahayataFeatureSections";
import ToolSahayataHero from "../../components/Products/ToolSahayata/ToolSahayataHero";
import ToolSahayataPlatformTabs from "../../components/Products/ToolSahayata/ToolSahayataPlatformTabs";
import ToolSahayataProblemSolution from "../../components/Products/ToolSahayata/ToolSahayataProblemSolution";
import ToolSahayataSubNav from "../../components/Products/ToolSahayata/ToolSahayataSubNav";
import ToolSahayataTeams from "../../components/Products/ToolSahayata/ToolSahayataTeams";
import ToolSahayataWorkflowFlow from "../../components/Products/ToolSahayata/ToolSahayataWorkflowFlow";

export const metadata: Metadata = buildPageMetadata({
  title: "ToolSahayata | 60+ AI OCR, PDF, QR & Workflow Tools | TechSahayata",
  description:
    "All-in-one digital utility and AI productivity platform with 13 PDF tools, AI OCR & Q&A, multi-step workflow builder, 24h QR file sharing, image studio, developer workbench, Kanban tasks, and CV Engine Pro.",
  path: "/platforms/toolsahayata",
  keywords: ["ToolSahayata", "AI OCR", "PDF Tools", "QR File Sharing", "Workflow Builder", "TechSahayata"],
});

export default function ToolSahayataPage() {
  return (
    <main className="vendorflow-page toolsahayata-page w-full overflow-x-clip overscroll-x-none bg-white text-slate-900">
      <ToolSahayataHero />
      <ToolSahayataSubNav />
      <ToolSahayataProblemSolution />
      <ToolSahayataWorkflowFlow />
      <ToolSahayataPlatformTabs />
      <ToolSahayataFeatureSections />
      <ToolSahayataTeams />
      <ToolSahayataArchitectureAndStack />
      <ToolSahayataFaqAndCta />
    </main>
  );
}
