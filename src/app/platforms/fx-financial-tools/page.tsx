import type { Metadata } from "next";
import FxProductClient from "../../components/Products/FxPlatform/FxProductClient";

export const metadata: Metadata = {
  title: "FX Management Platform | Treasury, Exposure & Hedging | TechSahayata",
  description:
    "Enterprise FX treasury, exposure, and hedging management system covering exports, imports, forwards, PCFC, EEFC, daily settlements, MTM valuations, RMP compliance, Excel automation, and maker-checker approvals.",
};

export default function FxFinancialToolsPage() {
  return <FxProductClient />;
}
