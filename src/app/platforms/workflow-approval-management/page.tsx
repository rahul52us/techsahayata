import type { Metadata } from "next";
import WorkflowApprovalClient from "../../components/Products/WorkflowApproval/WorkflowApprovalClient";

export const metadata: Metadata = {
  title: "Workflow & Approval Management | TechSahayata",
  description:
    "A configurable, rule-based approval engine for dynamic routing, parallel and sequential approvals, SLAs, escalations, and immutable audit trails.",
};

export default function WorkflowApprovalManagementPage() {
  return <WorkflowApprovalClient />;
}
