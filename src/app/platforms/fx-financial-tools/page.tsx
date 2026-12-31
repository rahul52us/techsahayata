import type { Metadata } from "next";
import FxProductClient from "../../components/Products/FxPlatform/FxProductClient";
import { buildPageMetadata } from "../../components/utils/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "FX Management Platform | Treasury, Exposure & Hedging | TechSahayata",
  description:
    "Enterprise FX treasury, exposure, and hedging management system covering exports, imports, forwards, PCFC, EEFC, daily settlements, MTM valuations, RMP compliance, Excel automation, and maker-checker approvals.",
  path: "/platforms/fx-financial-tools",
  keywords: ["FX Management Platform", "Treasury Software", "Hedging", "MTM Valuation", "TechSahayata"],
});

export default function FxFinancialToolsPage() {
  return <FxProductClient />;
}
