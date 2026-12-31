import type { Metadata } from "next";
import { buildPageMetadata } from "../../components/utils/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Expense Management | Automated Reimbursements | TechSahayata",
  description:
    "Automate employee expense tracking, receipt OCR, policy checks, and multi-level reimbursement approvals with TechSahayata.",
  path: "/platforms/expense",
  keywords: ["Expense Management", "Reimbursements", "Receipt OCR", "TechSahayata"],
});

export default function ExpenseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
