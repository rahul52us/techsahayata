export interface ProductConfig {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  shortCategory: string;
  description: string;
  highlights: string[];
  route: string;
  liveDemoUrl: string;
  status: "live" | "coming-soon";
  accentGradient: string;
  badgeText?: string;
}

export interface VendorFlowFeatureTab {
  id: string;
  label: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  points: string[];
}

export interface VendorFlowFaqItem {
  question: string;
  answer: string;
}

// Centralized VendorFlow deployment URL (set NEXT_PUBLIC_VENDORFLOW_URL in .env.local when available)
export const VENDORFLOW_LIVE_DEMO_URL =
  process.env.NEXT_PUBLIC_VENDORFLOW_URL || "/demo";

export const PRODUCTS_CATALOG: ProductConfig[] = [
  {
    slug: "vendorflow",
    name: "VendorFlow",
    tagline: "Transform Vendor Onboarding Into Intelligent Workflows.",
    category: "Vendor Management & Workflow Automation",
    shortCategory: "B2B SaaS Platform",
    description:
      "Transform vendor onboarding and document approvals with configurable workflows, automated document processing, and intelligent approval management.",
    highlights: [
      "Dynamic Workflow Builder",
      "Automated Vendor Onboarding",
      "Document OCR & Email Processing",
      "Multi-Level Approvals",
      "Webhook Automation",
      "Enterprise-Ready Architecture",
    ],
    route: "/platforms/vendorflow",
    liveDemoUrl: VENDORFLOW_LIVE_DEMO_URL,
    status: "live",
    accentGradient: "from-blue-600 via-sky-500 to-cyan-400",
    badgeText: "Flagship Platform",
  },
];

export const COMING_SOON_PRODUCTS: ProductConfig[] = [
  {
    slug: "docpulse-ai",
    name: "DocPulse AI",
    tagline: "Intelligent Document Extraction & Classification.",
    category: "Document Intelligence",
    shortCategory: "Coming Soon",
    description:
      "High-accuracy OCR pipelines and automated data extraction tailored for invoices, compliance records, and financial statements.",
    highlights: [
      "Automated Field Extraction",
      "Multi-Format Ingestion",
      "API & Webhook Export",
    ],
    route: "/platforms",
    liveDemoUrl: "/connect",
    status: "coming-soon",
    accentGradient: "from-sky-500 to-indigo-500",
    badgeText: "In Development",
  },
  {
    slug: "opsgrid",
    name: "OpsGrid",
    tagline: "Unified Internal Operations & Audit Console.",
    category: "Operations & Compliance",
    shortCategory: "Coming Soon",
    description:
      "Centralize internal requests, departmental sign-offs, and audit trails across finance, legal, and procurement teams.",
    highlights: [
      "Custom Request Forms",
      "Role-Based Routing",
      "Real-Time SLA Tracking",
    ],
    route: "/platforms",
    liveDemoUrl: "/connect",
    status: "coming-soon",
    accentGradient: "from-cyan-500 to-blue-600",
    badgeText: "Planned",
  },
];

export const VENDORFLOW_HERO_DATA = {
  categoryLabel: "VENDOR MANAGEMENT & WORKFLOW AUTOMATION",
  heading: "Every Vendor. Every Document. Every Approval. One Connected Platform.",
  description:
    "VendorFlow transforms vendor onboarding, document processing, and multi-level approvals into configurable, automated business workflows.",
  primaryCta: { label: "Request a Demo", href: "/demo" },
  secondaryCta: { label: "Explore Features", href: "#platform-overview" },
};

export const VENDORFLOW_PROBLEM_VS_SOLUTION = {
  heading: "Manual Processes Shouldn't Slow Your Business Down.",
  subheading:
    "Replace fragmented email threads and static spreadsheets with a unified, auditable workflow engine.",
  traditional: {
    label: "Traditional Process",
    badge: "Manual & Fragmented",
    items: [
      "Endless email conversations",
      "Manual document collection",
      "Spreadsheet-based tracking",
      "Approval bottlenecks",
      "Limited visibility",
      "Missing audit records",
    ],
  },
  vendorflow: {
    label: "With VendorFlow",
    badge: "Automated & Auditable",
    items: [
      "Automated vendor submissions",
      "Centralized document management",
      "Configurable approval workflows",
      "Automated notifications",
      "Real-time approval tracking",
      "Complete approval history",
    ],
  },
  pairs: [
    {
      id: "email-chaos",
      problemTitle: "Endless email conversations",
      problemDetail:
        "Quotes, KYC forms, and follow-ups get buried across personal inboxes with no single owner.",
      solutionTitle: "Automated vendor submissions",
      solutionDetail:
        "Vendors submit forms and files via a guided portal or monitored inbox—automatically grouped into one record.",
      impact: "Zero lost threads",
    },
    {
      id: "manual-docs",
      problemTitle: "Manual document collection",
      problemDetail:
        "Teams chase missing tax IDs, bank proofs, and certificates one by one and rename files by hand.",
      solutionTitle: "Centralized document management",
      solutionDetail:
        "Required documents are validated at upload, stored securely, and linked directly to the vendor profile.",
      impact: "100% complete packets",
    },
    {
      id: "spreadsheet-tracking",
      problemTitle: "Spreadsheet-based tracking",
      problemDetail:
        "Static sheets go stale fast, break formulas, and can't enforce validation or multi-level rules.",
      solutionTitle: "Configurable approval workflows",
      solutionDetail:
        "Route requests through custom schemas and multi-stage approval rules without touching a spreadsheet.",
      impact: "Structured & error-free",
    },
    {
      id: "bottlenecks",
      problemTitle: "Approval bottlenecks",
      problemDetail:
        "Requests sit idle for days because reviewers don't know it's their turn or lack context to act.",
      solutionTitle: "Automated notifications",
      solutionDetail:
        "Instant alerts, reminders, and clean review summaries nudge the right approver at the exact right step.",
      impact: "3x faster sign-offs",
    },
    {
      id: "limited-visibility",
      problemTitle: "Limited visibility",
      problemDetail:
        "Procurement and finance have to ping colleagues just to find out whose desk a vendor is stuck on.",
      solutionTitle: "Real-time approval tracking",
      solutionDetail:
        "See live stage status, pending owners, and SLA timers across every onboarding request in one view.",
      impact: "Live status at a glance",
    },
    {
      id: "missing-audit",
      problemTitle: "Missing audit records",
      problemDetail:
        "When compliance asks who approved a vendor and why, teams scramble to piece together old emails.",
      solutionTitle: "Complete approval history",
      solutionDetail:
        "Every edit, comment, document version, and timestamped sign-off is logged in an immutable audit trail.",
      impact: "Audit-ready anytime",
    },
  ],
};

export const VENDORFLOW_FEATURE_TABS: VendorFlowFeatureTab[] = [
  {
    id: "workflow-builder",
    label: "Visual Workflow & Schema Builder",
    shortLabel: "Workflow Builder",
    title: "Visual Workflow & Schema Builder",
    subtitle:
      "Design dynamic forms with custom fields, structured line-item tables, and sequential approval hierarchies without writing code.",
    points: [
      "Dynamic form builder with text, date, dropdowns & file uploads",
      "Configure structured line-item tables for financial & PO data",
      "Define sequential approval levels with clear ownership",
      "Configure per-level field editability & validation rules",
      "Define rejection return rules to route items back cleanly",
      "Support bulk approvals and fast-forward actions",
    ],
  },
  {
    id: "vendor-onboarding",
    label: "Vendor Onboarding & Self-Service Portal",
    shortLabel: "Vendor Portal",
    title: "Vendor Onboarding & Self-Service Portal",
    subtitle:
      "Empower external vendors to submit company profiles, finance forms, and compliance files through secure invitation links.",
    points: [
      "Create reusable vendor onboarding templates",
      "Send secure, time-bound invitation links to vendors",
      "Guided self-service portal for external vendor submissions",
      "Collect compliance, tax, and banking documents in one place",
      "Track onboarding progress in real time",
      "Maintain clean, centralized vendor master records",
    ],
  },
  {
    id: "email-ocr",
    label: "Automated Email Processing & OCR",
    shortLabel: "Email & OCR",
    title: "Automated Email Processing & OCR",
    subtitle:
      "Monitor company email inboxes and convert incoming PDF and document attachments into structured workflow submissions.",
    points: [
      "Connect company email inboxes via IMAP",
      "Automatically monitor configured inboxes for new attachments",
      "Process PDFs and scanned files using built-in OCR pipelines",
      "Extract structured vendor & tax data into form fields",
      "Generate sequential document IDs automatically",
      "Create and route documents straight into approval workflows",
    ],
  },
  {
    id: "multi-level-approvals",
    label: "Multi-Level Approval Management",
    shortLabel: "Approvals",
    title: "Multi-Level Approval Management",
    subtitle:
      "Keep stakeholders aligned with sequential sign-offs, complete audit trails, level-by-level snapshots, and real-time alerts.",
    points: [
      "Configure sequential approval hierarchies across departments",
      "Track pending approvers and bottlenecks at a glance",
      "Maintain level-by-level value snapshots for complete auditability",
      "Capture reviewer comments, decisions, and timestamps",
      "Attach additional supporting documents during review",
      "Real-time notifications and email alerts for pending actions",
    ],
  },
  {
    id: "webhooks-automation",
    label: "Webhooks & Workflow Automation",
    shortLabel: "Webhooks",
    title: "Webhooks & Workflow Automation",
    subtitle:
      "Connect VendorFlow to your ERP, accounting, or internal APIs with reliable event triggers and fallback paths.",
    points: [
      "Configure automated triggers on approval and rejection events",
      "Send automated email notifications to internal & vendor teams",
      "Trigger external HTTP webhooks with structured payloads",
      "Execute actions at individual approval levels",
      "Maintain complete trigger execution history and logs",
      "Support fallback routing when webhook execution fails",
    ],
  },
  {
    id: "multi-tenancy",
    label: "Enterprise Multi-Tenancy & Customization",
    shortLabel: "Multi-Tenancy",
    title: "Enterprise Multi-Tenancy & Customization",
    subtitle:
      "Run isolated company workspaces with custom logos, theme colors, dedicated email servers, and flexible storage.",
    points: [
      "Isolated company workspaces with strict tenant boundaries",
      "Custom workspace branding, logos, and theme colors",
      "Organization-specific SMTP and IMAP configurations",
      "Role-based access control for teams and reviewers",
      "Configurable document storage backends",
      "MongoDB GridFS and Cloudflare R2 support out of the box",
    ],
  },
];

export const VENDORFLOW_TEAMS = [
  {
    id: "procurement",
    role: "Procurement & Operations",
    summary: "Streamline vendor intake and eliminate manual follow-ups.",
    points: [
      "Manage vendor onboarding from invitation to approval",
      "Configure workflows tailored to vendor categories",
      "Monitor vendor submissions in real time",
      "Maintain accurate vendor master data",
    ],
  },
  {
    id: "finance",
    role: "Finance & Compliance",
    summary: "Verify banking, tax, and line-item records with full traceability.",
    points: [
      "Review structured financial forms",
      "Verify banking and compliance documents",
      "Review line-item tables with level snapshots",
      "Maintain complete approval history",
    ],
  },
  {
    id: "admins",
    role: "Organization Administrators",
    summary: "Control workspace governance, branding, and integrations.",
    points: [
      "Manage users and role-based permissions",
      "Configure multi-level approval processes",
      "Customize company branding and theme colors",
      "Manage SMTP & IMAP email integrations",
    ],
  },
  {
    id: "vendors",
    role: "External Vendors",
    summary: "A friction-free onboarding experience without account clutter.",
    points: [
      "Complete onboarding via secure invitation links",
      "Submit required compliance & tax documents",
      "Update company information cleanly",
      "Track submission status transparently",
    ],
  },
];

export const VENDORFLOW_ARCHITECTURE_PILLARS = [
  {
    title: "Multi-Tenant Data Isolation",
    description:
      "Each organization operates inside an isolated workspace boundary with dedicated configurations and records.",
  },
  {
    title: "Role-Based Access Control",
    description:
      "Granular permissions determine who can configure schemas, review stages, edit fields, or approve submissions.",
  },
  {
    title: "Configurable Approval Workflows",
    description:
      "Sequential stages, rejection return rules, and fast-forward actions adapt to your internal policies.",
  },
  {
    title: "Real-Time Notifications",
    description:
      "Live updates and automated email alerts keep approvers and coordinators informed immediately.",
  },
  {
    title: "Flexible Document Storage",
    description:
      "Store attachments reliably using MongoDB GridFS, Cloudflare R2, or S3-compatible object storage.",
  },
  {
    title: "Company-Specific Email Integrations",
    description:
      "Connect organization-owned IMAP and SMTP servers for automated ingestion and branded notifications.",
  },
  {
    title: "Webhook-Based External Connectivity",
    description:
      "Dispatch structured HTTP events on approval or rejection with execution logs and fallback routing.",
  },
  {
    title: "Centralized Document History",
    description:
      "Every submission retains sequential IDs, level-by-level value snapshots, comments, and timestamps.",
  },
];

export const VENDORFLOW_FAQS: VendorFlowFaqItem[] = [
  {
    question: "What is VendorFlow?",
    answer:
      "VendorFlow is a multi-tenant B2B SaaS platform for vendor onboarding, document workflow automation, and multi-level approval management. It replaces scattered email threads, static PDFs, and spreadsheets with configurable workflows and centralized audit history.",
  },
  {
    question: "Can we configure our own approval workflows?",
    answer:
      "Yes. Using the Visual Workflow & Schema Builder, organizations can define custom processes, dynamic forms, structured line-item tables, sequential approval levels, per-level field editability, and rejection return rules.",
  },
  {
    question: "Can external vendors submit documents?",
    answer:
      "Yes. Organizations can generate reusable onboarding templates and send secure invitation links to external vendors, allowing them to submit company details, finance forms, and compliance documents through the self-service portal.",
  },
  {
    question: "Does VendorFlow support multiple approval levels?",
    answer:
      "Yes. You can configure sequential multi-level approval hierarchies across departments. Each stage captures reviewer comments, timestamps, supporting attachments, and level-by-level value snapshots, and supports bulk approvals and fast-forward actions.",
  },
  {
    question: "Can documents be processed automatically through email?",
    answer:
      "Yes. VendorFlow connects to your company email inboxes via IMAP, monitors incoming messages, extracts PDF and document attachments, assigns sequential document IDs, and routes them into configured workflows.",
  },
  {
    question: "Does the platform support OCR?",
    answer:
      "Yes. Incoming attachments and uploaded documents can be processed through VendorFlow's OCR pipeline to extract structured information into workflow fields.",
  },
  {
    question: "Can different companies have their own branding?",
    answer:
      "Yes. VendorFlow is built with multi-tenant workspace isolation. Each organization can customize its workspace with its own logo, theme colors, role-based access rules, and dedicated SMTP/IMAP email configurations.",
  },
  {
    question: "Can VendorFlow integrate with external systems?",
    answer:
      "Yes. You can configure automated HTTP webhooks and email triggers at individual approval levels or upon final approval/rejection, complete with execution history and fallback routing if a webhook fails.",
  },
];


export type PortfolioCategory =
  | "Enterprise & Ops"
  | "Commerce & Travel"
  | "Healthcare & Edu"
  | "Tools & Finance"
  | "Events";

export interface PortfolioProduct {
  slug: string;
  name: string;
  subtitle: string;
  category: PortfolioCategory;
  description: string;
  route: string;
  isFlagship?: boolean;
  iconName:
    | "ShoppingBag"
    | "GraduationCap"
    | "Building2"
    | "GitBranch"
    | "Plane"
    | "Wrench"
    | "Stethoscope"
    | "Landmark"
    | "CalendarDays"
    | "Users"
    | "BookOpen"
    | "Dumbbell";
  accentGradient: string;
  features: string[];
  idealFor: string[];
}

export const PORTFOLIO_CATEGORIES: ("All" | PortfolioCategory)[] = [
  "All",
  "Enterprise & Ops",
  "Commerce & Travel",
  "Healthcare & Edu",
  "Tools & Finance",
  "Events",
];

export const PRODUCT_PORTFOLIO: PortfolioProduct[] = [
  {
    slug: "ecommerce-platform",
    name: "E-commerce Platform",
    subtitle: "Online shopping & quick-commerce engine",
    category: "Commerce & Travel",
    description:
      "An online shopping and quick-commerce platform similar to Myntra and Zepto, built for high-speed storefronts, live inventory, and instant checkout.",
    route: "/platforms/ecommerce-platform",
    iconName: "ShoppingBag",
    accentGradient: "from-orange-500 to-rose-500",
    features: [
      "Catalog & variant management",
      "10-minute quick-commerce dispatch",
      "Cart, promo codes & payments",
      "Live order tracking & returns",
    ],
    idealFor: ["D2C Brands", "Retail Chains", "Hyperlocal Delivery"],
  },
  {
    slug: "school-management-system",
    name: "School Management System",
    subtitle: "End-to-end campus & academic ERP",
    category: "Healthcare & Edu",
    description:
      "A complete solution for managing school operations, students, teachers, fees, attendance, examinations, and parent communication.",
    route: "/platforms/school-management-system",
    iconName: "GraduationCap",
    accentGradient: "from-indigo-500 to-blue-600",
    features: [
      "Student & teacher profiles",
      "Fee collection & receipts",
      "Daily attendance & timetables",
      "Examinations & report cards",
    ],
    idealFor: ["K-12 Schools", "Academies", "Educational Trusts"],
  },
  {
    slug: "vendorflow",
    name: "Vendor Management Portal (VendorFlow)",
    subtitle: "Onboarding, verification, POs & invoices",
    category: "Enterprise & Ops",
    description:
      "A platform for vendor onboarding, document management, verification, multi-level approvals, purchase orders, and invoices.",
    route: "/platforms/vendorflow",
    isFlagship: true,
    iconName: "Building2",
    accentGradient: "from-blue-600 via-sky-500 to-cyan-400",
    features: [
      "Self-service vendor onboarding",
      "Document OCR & email ingestion",
      "Verification & multi-level approvals",
      "Purchase orders & invoice tracking",
    ],
    idealFor: ["Procurement Teams", "Finance & Compliance", "Enterprises"],
  },
  {
    slug: "workflow-approval-management",
    name: "Workflow & Approval Management",
    subtitle: "Configurable multi-level business processes",
    category: "Enterprise & Ops",
    description:
      "A configurable workflow system for managing multi-level approvals, tasks, conditional routing, and internal business processes.",
    route: "/platforms/workflow-approval-management",
    iconName: "GitBranch",
    accentGradient: "from-sky-500 to-indigo-600",
    features: [
      "Visual workflow & schema builder",
      "Sequential & conditional routing",
      "Task SLAs & escalation alerts",
      "Complete timestamped audit trail",
    ],
    idealFor: ["Operations Teams", "Legal & Finance", "Mid-to-Large Orgs"],
  },
  {
    slug: "travel-management-crm",
    name: "Travel Management & CRM",
    subtitle: "Leads, itineraries, quotes & WhatsApp sharing",
    category: "Commerce & Travel",
    description:
      "A platform to create and manage travel leads, generate polished quotations, manage customers, and share itineraries through WhatsApp and email.",
    route: "/platforms/travel-management-crm",
    iconName: "Plane",
    accentGradient: "from-cyan-500 to-teal-500",
    features: [
      "Lead pipeline & follow-up reminders",
      "Instant quotation & itinerary builder",
      "One-click WhatsApp & email sharing",
      "Customer & booking history",
    ],
    idealFor: ["Travel Agencies", "Tour Operators", "DMC Teams"],
  },
  {
    slug: "toolsahayata",
    name: "ToolSahayata",
    subtitle: "PDF, QR & everyday digital utilities",
    category: "Tools & Finance",
    description:
      "An online utility platform offering smart PDF tools, QR code generation, document processing, and many other fast digital productivity tools.",
    route: "/platforms/toolsahayata",
    iconName: "Wrench",
    accentGradient: "from-amber-500 to-orange-500",
    features: [
      "Smart PDF & text utilities",
      "PDF merge, split & compression",
      "Custom QR code generator",
      "Browser-fast utility suite",
    ],
    idealFor: ["Professionals", "Students", "Operations Teams"],
  },
  {
    slug: "dental-management-system",
    name: "Dental Management System",
    subtitle: "Complete dental clinic & practice suite",
    category: "Healthcare & Edu",
    description:
      "A complete practice management solution for dentists, including patient records, appointments, treatments, prescriptions, and billing.",
    route: "/platforms/dental-management-system",
    iconName: "Stethoscope",
    accentGradient: "from-emerald-500 to-teal-600",
    features: [
      "Digital patient records & charts",
      "Appointment scheduling & reminders",
      "Treatment plans & prescriptions",
      "Clinic billing & payment logs",
    ],
    idealFor: ["Dental Clinics", "Multi-Chair Practices", "Specialists"],
  },
  {
    slug: "fx-financial-tools",
    name: "FX Management Platform",
    subtitle: "Treasury, exposure, hedging & MTM suite",
    category: "Tools & Finance",
    description:
      "An enterprise Foreign Exchange (FX) treasury platform to manage exports, imports, forwards, PCFC, EEFC, daily settlements, live MTM valuations, RMP compliance, and maker-checker approvals.",
    route: "/platforms/fx-financial-tools",
    iconName: "Landmark",
    accentGradient: "from-blue-600 to-sky-500",
    features: [
      "Export, Import & Forward registers",
      "RMP hedging compliance & live MTM",
      "Excel bulk uploads & row validation",
      "Maker-checker approvals & RBAC",
    ],
    idealFor: ["Corporate Treasury", "Exporters & Importers", "FX Advisors"],
  },
  {
    slug: "baethak",
    name: "BAETHAK – Event Management Platform",
    subtitle: "Publish events, ticketing & registrations",
    category: "Events",
    description:
      "A platform where hosts can create and publish events, manage registrations, accept payments, and allow users to discover, register for, pay for, and join events.",
    route: "/platforms/baethak",
    iconName: "CalendarDays",
    accentGradient: "from-pink-500 to-rose-600",
    features: [
      "Event creation & public discovery",
      "Attendee registrations & passes",
      "Integrated online payments",
      "Check-in & event join links",
    ],
    idealFor: ["Event Hosts", "Communities", "Workshops & Conferences"],
  },
  {
    slug: "hrms-portal",
    name: "HRMS Portal",
    subtitle: "Employee lifecycle, attendance & payroll",
    category: "Enterprise & Ops",
    description:
      "A complete Human Resource Management System covering employee management, onboarding, attendance, leave tracking, payroll, and HR workflows.",
    route: "/platforms/hrms-portal",
    iconName: "Users",
    accentGradient: "from-blue-500 to-indigo-600",
    features: [
      "Employee directory & onboarding",
      "Attendance & leave management",
      "Automated payroll processing",
      "HR approvals & policy workflows",
    ],
    idealFor: ["HR Teams", "Growing Companies", "People Operations"],
  },
  {
    slug: "lms",
    name: "LMS (Learning Management System)",
    subtitle: "Courses, SCORM, quizzes & certifications",
    category: "Healthcare & Edu",
    description:
      "An e-learning platform for managing online courses, SCORM content, learning materials, assessments, quizzes, student progress tracking, and certifications.",
    route: "/platforms/lms",
    iconName: "BookOpen",
    accentGradient: "from-teal-500 to-emerald-600",
    features: [
      "Course builder & SCORM support",
      "Assessments, quizzes & grading",
      "Learner progress analytics",
      "Automated completion certificates",
    ],
    idealFor: ["EdTech Platforms", "Corporate Training", "Institutes"],
  },
  {
    slug: "gym-management-system",
    name: "Gym & Fitness Management",
    subtitle: "Memberships, biometric check-ins & trainer CRM",
    category: "Healthcare & Edu",
    description:
      "A complete fitness studio and gym operations platform for managing member subscriptions, biometric/QR check-ins, trainer schedules, and automated renewal alerts.",
    route: "/platforms/gym-management-system",
    iconName: "Dumbbell",
    accentGradient: "from-lime-500 to-emerald-600",
    features: [
      "Biometric & QR member check-ins",
      "Membership plans & renewal alerts",
      "Trainer & batch scheduling",
      "Automated invoice & WhatsApp reminders",
    ],
    idealFor: ["Fitness Studios", "Gym Chains", "Health Clubs"],
  },
];


export interface VendorOnboardingStage {
  step: string;
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  items: string[];
  resultingStatus: string;
}

export interface VendorOnboardingStatus {
  label: string;
  description: string;
  tone: "slate" | "sky" | "amber" | "orange" | "emerald" | "rose" | "stone";
}

export const VENDOR_ONBOARDING_STAGES: VendorOnboardingStage[] = [
  {
    step: "01",
    id: "invitation",
    title: "Invitation & Registration",
    shortTitle: "Invite & Register",
    summary:
      "Internal team sends a secure, time-limited onboarding invite link via email, or the vendor self-registers via the Vendor Portal.",
    items: [
      "Time-limited onboarding invite link sent by Procurement/Admin",
      "Self-registration option through the Vendor Portal",
      "Account credential creation with OTP or magic-link verification",
    ],
    resultingStatus: "Invited",
  },
  {
    step: "02",
    id: "company-profile",
    title: "Company & Business Profile",
    shortTitle: "Company Profile",
    summary:
      "Capture core legal entity details, business classification, key contacts, and verified addresses in one structured form.",
    items: [
      "Legal entity name, DBA/trade name, business type (LLC, Corp, Sole Proprietor), year established & website",
      "Primary & secondary contact details (name, role, email, phone)",
      "Registered business address and remittance/billing address",
    ],
    resultingStatus: "Draft / In Progress",
  },
  {
    step: "03",
    id: "tax-compliance",
    title: "Tax, Legal & Compliance Information",
    shortTitle: "Tax & Compliance",
    summary:
      "Collect tax identifiers, required regulatory certificates, insurance policies with expiry tracking, and signed legal agreements.",
    items: [
      "Tax ID / EIN / VAT / GST registration number & tax forms (W-9, W-8BEN, GST certificate)",
      "Business license, Certificate of Incorporation & insurance certificates with expiry dates",
      "NDA, Master Service Agreement (MSA) & Code of Conduct acknowledgment with e-signature",
    ],
    resultingStatus: "Draft / In Progress",
  },
  {
    step: "04",
    id: "banking-payment",
    title: "Banking & Payment Details",
    shortTitle: "Banking & Payment",
    summary:
      "Verify payout preferences, masked bank account details, official verification documents, and agreed payment terms.",
    items: [
      "Preferred payment method (ACH, Wire, Check, SEPA)",
      "Bank name, account holder, routing/SWIFT/IBAN & account number (masked after submission)",
      "Voided check or bank verification letter + payment terms (Net 30, Net 45, Net 60)",
    ],
    resultingStatus: "Draft / In Progress",
  },
  {
    step: "05",
    id: "review-submission",
    title: "Review & Submission",
    shortTitle: "Review & Submit",
    summary:
      "A complete summary screen runs validation checks on all entered fields and uploaded documents before formal submission.",
    items: [
      "Full summary of entered data and uploaded compliance files",
      "Automated validation checks for missing or expired items",
      "Vendor certifies accuracy and submits — status moves to Pending Review",
    ],
    resultingStatus: "Pending Review",
  },
  {
    step: "06",
    id: "activation",
    title: "Activation",
    shortTitle: "Activation",
    summary:
      "Once all approvals pass, the supplier becomes an Active vendor with full access to purchase orders, invoices, and renewals.",
    items: [
      "Vendor status automatically transitions to Active",
      "Welcome email dispatched with portal credentials",
      "Full access to POs, invoices, payment tracking & document renewals",
    ],
    resultingStatus: "Approved / Active",
  },
];

export const VENDOR_ONBOARDING_STATUSES: VendorOnboardingStatus[] = [
  {
    label: "Invited",
    description: "Invite sent, not yet started",
    tone: "slate",
  },
  {
    label: "Draft / In Progress",
    description: "Vendor is filling out the form",
    tone: "sky",
  },
  {
    label: "Pending Review",
    description: "Submitted, awaiting internal approvals",
    tone: "amber",
  },
  {
    label: "Changes Requested",
    description: "Returned to vendor for missing or invalid info",
    tone: "orange",
  },
  {
    label: "Approved / Active",
    description: "Fully onboarded and ready for transactions",
    tone: "emerald",
  },
  {
    label: "Rejected",
    description: "Declined with mandatory reason logged",
    tone: "rose",
  },
  {
    label: "Suspended / Inactive",
    description: "Temporarily disabled (e.g., expired compliance docs)",
    tone: "stone",
  },
];

export const WORKFLOW_APPROVAL_DATA = {
  pipelineStages: [
    {
      stage: "Stage 1",
      title: "Procurement / Vendor Ops Review",
      owner: "Procurement Team",
      mode: "Sequential Entry",
      sla: "24h SLA",
      description:
        "Verifies business legitimacy, category fit, and completeness of the submitted profile before compliance checks.",
      checks: [
        "Legal entity & trade name verification",
        "Category & regional alignment check",
        "Completeness of required contacts & addresses",
      ],
    },
    {
      stage: "Stage 2",
      title: "Legal & Compliance Check",
      owner: "Legal & Risk",
      mode: "Parallel Option",
      sla: "48h SLA",
      description:
        "Validates tax IDs, insurance coverage, sanctions/watchlist screening, and signed agreements (NDA/MSA).",
      checks: [
        "Tax ID / EIN / VAT / GST & W-9/W-8BEN validation",
        "Insurance coverage & expiry date verification",
        "Sanctions screening & signed NDA/MSA check",
      ],
    },
    {
      stage: "Stage 3",
      title: "Finance & Banking Verification",
      owner: "Finance Ops",
      mode: "Parallel Option",
      sla: "24h SLA",
      description:
        "Verifies bank account ownership, tax forms, and approves payment terms (Net 30 / 45 / 60).",
      checks: [
        "Bank ownership & voided check / letter match",
        "Routing / SWIFT / IBAN format verification",
        "Payment method & Net terms approval",
      ],
    },
    {
      stage: "Stage 4",
      title: "Final Executive / Department Sign-Off",
      owner: "VP / Dept Head",
      mode: "Conditional",
      sla: "48h SLA",
      description:
        "Triggered automatically for high-spend vendors, strategic categories, or non-standard payment terms.",
      checks: [
        "Auto-triggered by spend threshold or risk tier",
        "Exception review for non-standard payment terms",
        "Final activation sign-off with audit snapshot",
      ],
    },
  ],
  capabilities: [
    {
      id: "conditional-routing",
      title: "Conditional Routing Rules",
      description:
        "Route approvals dynamically based on vendor category, country/region, risk tier, or expected annual spend.",
      badge: "Dynamic Rules",
    },
    {
      id: "parallel-sequential",
      title: "Parallel vs. Sequential Approvals",
      description:
        "Run Legal and Finance checks in parallel to speed up onboarding, or enforce strict sequential sign-off.",
      badge: "Flexible Flow",
    },
    {
      id: "approver-actions",
      title: "Actions Available to Approvers",
      description:
        "Approve to advance, Request Changes with inline comments, Reject with reason codes, or Reassign when out of office.",
      badge: "Full Control",
    },
    {
      id: "slas-escalations",
      title: "SLAs, Reminders & Escalations",
      description:
        "Configure SLA timers per stage (24h/48h), send automated reminders before breach, and auto-escalate overdue tasks.",
      badge: "Zero Bottlenecks",
    },
    {
      id: "change-management",
      title: "Change Management (Post-Onboarding)",
      description:
        "Sensitive updates like bank account, tax ID, or legal name changes automatically trigger re-approval to prevent fraud.",
      badge: "Fraud Prevention",
    },
    {
      id: "audit-trail",
      title: "Audit Trail & Activity Log",
      description:
        "Immutable timestamped log of every action: who viewed, commented, approved, rejected, or edited any field and document.",
      badge: "Immutable Log",
    },
  ],
  approverActions: [
    {
      id: "approve",
      label: "Approve",
      outcome: "Moves the request to the next stage (or activates the vendor if final stage).",
      detail:
        "Captures reviewer identity, timestamp, and a frozen snapshot of all verified fields and attachments.",
      badge: "Advances Stage",
    },
    {
      id: "request-changes",
      label: "Request Changes",
      outcome:
        "Sends the application back to the vendor with inline comments specifying which fields or documents need correction.",
      detail:
        "Vendor status updates to Changes Requested; only flagged sections require re-submission.",
      badge: "Inline Feedback",
    },
    {
      id: "reject",
      label: "Reject",
      outcome: "Terminates the onboarding request with a mandatory reason code.",
      detail:
        "Logs the rejection reason permanently in the audit trail and notifies the requesting team.",
      badge: "Reason Logged",
    },
    {
      id: "reassign",
      label: "Reassign / Delegate",
      outcome: "Transfers the review task to another team member when out of office.",
      detail:
        "Preserves SLA timers and records the delegation chain so approvals never stall.",
      badge: "Zero Downtime",
    },
  ],
  faqs: [
    {
      question: "Can we run Legal and Finance approvals in parallel?",
      answer:
        "Yes. Each workflow stage can be configured to run sequentially or in parallel. For example, Legal & Compliance and Finance & Banking Verification can execute simultaneously after Procurement review to cut onboarding time in half.",
    },
    {
      question: "How do conditional routing rules work?",
      answer:
        "You can define rules based on vendor category, country/region, risk tier, or expected annual spend—for instance, automatically adding a Final Executive Sign-Off stage when expected spend exceeds your threshold.",
    },
    {
      question: "What happens if an approver misses an SLA deadline?",
      answer:
        "Each stage supports configurable SLA timers (e.g., 24h or 48h). Automated email and in-app reminders trigger before breach, and overdue tasks auto-escalate to a designated manager or backup approver.",
    },
    {
      question: "How does post-onboarding change management prevent fraud?",
      answer:
        "When an active vendor or internal user updates sensitive fields such as bank account numbers, tax IDs, or legal entity names, the system automatically triggers a re-approval workflow before those changes take effect.",
    },
  ],
};
