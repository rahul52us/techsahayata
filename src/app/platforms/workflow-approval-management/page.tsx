import type { Metadata } from "next";
import WorkflowApprovalClient from "../../components/Products/WorkflowApproval/WorkflowApprovalClient";
import { buildPageMetadata } from "../../components/utils/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Workflow & Approval Management | TechSahayata",
  description:
    "A configurable, rule-based approval engine for dynamic routing, parallel and sequential approvals, SLAs, escalations, and immutable audit trails.",
  path: "/platforms/workflow-approval-management",
  keywords: ["Workflow Management", "Approval Engine", "SLA Escalations", "Audit Trail", "TechSahayata"],
});

export default function WorkflowApprovalManagementPage() {
  return <WorkflowApprovalClient />;
}
