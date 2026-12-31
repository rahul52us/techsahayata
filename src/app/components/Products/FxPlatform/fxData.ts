// Replace this URL with your FX Management Platform demo video when ready.
// Currently using the existing homepage demo video.
export const FX_DEMO_VIDEO_URL =
  "https://www.shutterstock.com/shutterstock/videos/4123452063/preview/stock-footage-seo-optimization-dashboard-featuring-ai-website-audit-keyword-rankings-organic-traffic-growth.webm";

export const FX_QUICK_NAV = [
  { id: "overview", label: "Overview" },
  { id: "about", label: "About" },
  { id: "demo-video", label: "Demo Video" },
  { id: "lifecycle", label: "Lifecycle" },
  { id: "registers", label: "FX Registers" },
  { id: "analytics", label: "Analytics & MTM" },
  { id: "governance", label: "Governance" },
  { id: "faq", label: "FAQ" },
];

export const FX_CURRENCY_PAIRS = [
  "USDINR",
  "EURINR",
  "CNYINR",
  "GBPINR",
  "JPYINR",
  "CHFINR",
  "RUBINR",
  "AEDINR",
  "SEKINR",
  "SGDINR",
  "BRLINR",
  "CADINR",
  "INRKRW",
  "AUDINR",
  "TRYINR",
  "INRIDR",
  "ZARINR",
  "INRARS",
  "SARINR",
  "MXNINR",
] as const;

export const FX_VALUE_PROPS = [
  {
    title: "End-to-End FX Lifecycle",
    detail:
      "Exports, imports, forwards, cancellations, PCFC, EEFC, daily settlements, MTM, and RP under one workspace.",
  },
  {
    title: "Real-Time Risk Visibility",
    detail:
      "Live KPIs for hedge ratios, INR MTM valuations, 15-day upcoming maturities, and unhedged exposures.",
  },
  {
    title: "Policy-Driven Compliance",
    detail:
      "Built-in RMP tracking compares Current vs. Prescribed Hedging % on Gross or Net basis.",
  },
  {
    title: "Excel-Friendly Automation",
    detail:
      "Sample .xlsx templates, bulk uploads with row-by-row error checks, and full dataset exports.",
  },
  {
    title: "Maker-Checker Approvals",
    detail:
      "Side-by-side field-level comparison before any edit is approved or rejected, with full history.",
  },
  {
    title: "Multi-Tenant RBAC",
    detail:
      "Super Admin -> Admin -> User hierarchy with unit, bank, policy, and per-module CRUD controls.",
  },
];

export const FX_LIFECYCLE_STEPS = [
  {
    id: "orders",
    step: "01",
    title: "Orders & Shipments",
    short: "Capture Exposures",
    summary:
      "Record export and import exposures across Shipments, Confirmed Orders, Forecasts, and LC/BC bills with live PO balance validation.",
    outputs: ["Export Register", "Import Register", "PO Balance Sync"],
  },
  {
    id: "hedging",
    step: "02",
    title: "Forward Hedging",
    short: "Book & Link Deals",
    summary:
      "Book forward contracts linked directly to underlying exposure references, with automatic hedge rate calculation and multi-deal linking.",
    outputs: ["Forward Register", "Forward Cancellation", "Multi-Hedge Drawer"],
  },
  {
    id: "credit",
    step: "03",
    title: "PCFC & EEFC",
    short: "Manage Credit & Accounts",
    summary:
      "Track pre-shipment credit drawdowns with Spot or Forward conversion modes alongside EEFC credits, debits, and weighted average rates.",
    outputs: ["PCFC Drawdowns", "EEFC Credits & Debits", "Bank Margin Auto-Apply"],
  },
  {
    id: "settlement",
    step: "04",
    title: "Daily Settlement",
    short: "Settle Exposures",
    summary:
      "Settle exposures via Spot Conversion, EEFC, PCFC Repayment, or Forward Contracts with real-time auto-calculation.",
    outputs: ["Daily Exposure Sheet", "Auto-Populate Watcher", "Settlement Drawer"],
  },
  {
    id: "governance",
    step: "05",
    title: "MTM & Approvals",
    short: "Value & Govern",
    summary:
      "Monitor INR Mark-to-Market valuations, RMP hedging gaps, RP forms, and approve edits through side-by-side Maker-Checker diffing.",
    outputs: ["MTM Valuation", "RP Forms", "Maker-Checker Diff"],
  },
];

export interface FxRegisterItem {
  id: string;
  label: string;
  shortLabel: string;
  badge: string;
  title: string;
  description: string;
  exposureTypes: string[];
  capabilities: string[];
  counts: { total: number; pending: number; approved: number; rejected: number };
  previewRows: { ref: string; meta: string; amount: string; status: "Approved" | "Pending" | "Active" }[];
  hasCalculator?: boolean;
}

export const FX_REGISTERS: FxRegisterItem[] = [
  {
    id: "export",
    label: "Export Register",
    shortLabel: "Export",
    badge: "Receivables",
    title: "Export Exposure Lifecycle & Multi-Hedge Linking",
    description:
      "Track every export receivable from forecast to shipment with live PO balance checks, synchronized due dates, and linked forward deals.",
    exposureTypes: ["Shipment", "Confirmed Order", "Forecast"],
    capabilities: [
      "PO Number lookup with live Remaining PO Balance validation",
      "Due Date Synchronization and forecast exposure fields",
      "Attach multiple forward deals via dedicated Hedge Deals Drawer",
      "Inspect settled amounts and filter by date range, type, or search",
    ],
    counts: { total: 148, pending: 12, approved: 131, rejected: 5 },
    previewRows: [
      { ref: "EXP-2026-104", meta: "USD · Shipment · PO-8821", amount: "$450,000", status: "Approved" },
      { ref: "EXP-2026-109", meta: "EUR · Confirmed Order", amount: "€210,000", status: "Pending" },
      { ref: "EXP-2026-112", meta: "GBP · Forecast · Q1", amount: "£180,000", status: "Active" },
    ],
  },
  {
    id: "import",
    label: "Import Register",
    shortLabel: "Import",
    badge: "Payables",
    title: "Import Exposures & LC/BC Forward Linkages",
    description:
      "Monitor import payables end-to-end including DA/DP, LC/BC Shifting, and LC/BC Direct forward linkages with full settlement tracking.",
    exposureTypes: ["Shipment", "Confirmed Order", "DA/DP", "LC/BC Shifting", "LC/BC Direct"],
    capabilities: [
      "Full import exposure lifecycle from order to final payment",
      "Import-specific forward linkages for LC/BC and DA/DP flows",
      "Real-time hedging status and settlement balance tracking",
      "Validation rules with date range and exposure type filters",
    ],
    counts: { total: 112, pending: 8, approved: 100, rejected: 4 },
    previewRows: [
      { ref: "IMP-2026-041", meta: "USD · LC/BC Direct", amount: "$320,000", status: "Approved" },
      { ref: "IMP-2026-047", meta: "JPY · DA/DP · BU-North", amount: "¥14,500,000", status: "Pending" },
      { ref: "IMP-2026-053", meta: "EUR · Confirmed Order", amount: "€165,000", status: "Active" },
    ],
  },
  {
    id: "forward",
    label: "Forward Register",
    shortLabel: "Forwards",
    badge: "Contracts",
    title: "Booked Forward Contracts & Outstanding Balances",
    description:
      "Manage every booked Export and Import forward contract with direct exposure linking, automatic hedge rate computation, and settlement lists.",
    exposureTypes: ["Export Forward", "Import Forward"],
    capabilities: [
      "Exposure Reference Selector links forwards to underlying deals",
      "Automatic Hedge Rate calculation from booking parameters",
      "Dedicated Settled List and Cancelled List per forward contract",
      "Real-time outstanding balance tracking across banks and units",
    ],
    counts: { total: 96, pending: 6, approved: 87, rejected: 3 },
    previewRows: [
      { ref: "FWD-4021", meta: "USDINR · Export · HDFC", amount: "$500,000", status: "Active" },
      { ref: "FWD-4028", meta: "EURINR · Import · ICICI", amount: "€250,000", status: "Approved" },
      { ref: "FWD-4035", meta: "GBPINR · Export · Axis", amount: "£120,000", status: "Pending" },
    ],
  },
  {
    id: "cancellation",
    label: "Forward Cancellation",
    shortLabel: "Cancellation",
    badge: "Auto-Calc",
    title: "Full or Partial Cancellations with Auto-Calculation Engine",
    description:
      "Select any active Forward Deal ID to auto-populate bank, currency, booked rate, and margin—then let the engine compute net rate & P&L.",
    exposureTypes: ["Full Cancel", "Partial Cancel"],
    capabilities: [
      "Fetches active Forward Deal IDs with auto-populated deal terms",
      "Auto-calculates P&L from Spot Booked, Forward Premium & Cash/Tom Spot",
      "Automatically sets Wash Rate to 1 for INR currency pairs",
      "Tracks remaining balance after partial cancellations cleanly",
    ],
    counts: { total: 24, pending: 2, approved: 21, rejected: 1 },
    previewRows: [],
    hasCalculator: true,
  },
  {
    id: "pcfc",
    label: "PCFC",
    shortLabel: "PCFC",
    badge: "Pre-Shipment",
    title: "Packing Credit in Foreign Currency Tracking",
    description:
      "Track pre-shipment foreign currency credit drawdowns, utilization, and repayments with dual Spot and Forward conversion modes.",
    exposureTypes: ["Spot Conversion", "Forward Conversion"],
    capabilities: [
      "Spot Conversion auto-applies bank margin from master setup",
      "Forward Conversion links hedge deal ref, premium & net rate",
      "Hedge Deal Selector & built-in Form Auto-Calculator",
      "PCFC Settlement View Drawer for complete repayment history",
    ],
    counts: { total: 38, pending: 3, approved: 34, rejected: 1 },
    previewRows: [
      { ref: "PCFC-701", meta: "USD · Forward Mode", amount: "$280,000", status: "Approved" },
      { ref: "PCFC-709", meta: "EUR · Spot + Margin", amount: "€95,000", status: "Pending" },
      { ref: "PCFC-714", meta: "USD · Repayment Open", amount: "$150,000", status: "Active" },
    ],
  },
  {
    id: "eefc",
    label: "EEFC Register",
    shortLabel: "EEFC",
    badge: "FX Accounts",
    title: "Exchange Earners' Foreign Currency Balances",
    description:
      "Track foreign currency credits, debits, weighted average rates, and INR closing balances across business units and banks.",
    exposureTypes: ["EEFC Export", "EEFC Import"],
    capabilities: [
      "Captures Business Unit, Exposure Ref, Date, Bank & Currency",
      "Computes Reference Rate and Weighted Average Rate automatically",
      "Tracks live Closing Balance and Closing Balance in INR",
      "Integrates directly with Daily Exposure Settlement workflows",
    ],
    counts: { total: 64, pending: 4, approved: 59, rejected: 1 },
    previewRows: [
      { ref: "EEFC-312", meta: "USD · Credit · Closing ₹2.1 Cr", amount: "$250,000", status: "Approved" },
      { ref: "EEFC-319", meta: "EUR · Debit · Import Settle", amount: "€72,000", status: "Approved" },
      { ref: "EEFC-324", meta: "USD · Credit · Pending Check", amount: "$110,000", status: "Pending" },
    ],
  },
];

export const FX_MTM_SAMPLE = [
  { deal: "FWD-4021", pair: "USDINR", type: "Export", os: "$350,000", booked: "84.12", current: "83.85", mtm: "+₹94,500", positive: true },
  { deal: "FWD-4028", pair: "EURINR", type: "Import", os: "€200,000", booked: "91.45", current: "91.90", mtm: "+₹90,000", positive: true },
  { deal: "FWD-4035", pair: "GBPINR", type: "Export", os: "£120,000", booked: "105.80", current: "106.25", mtm: "-₹54,000", positive: false },
];

export const FX_MAKER_CHECKER_SAMPLES = [
  {
    id: "fwd",
    label: "Forward #FWD-4021",
    module: "Forward Register",
    submittedBy: "Treasury Analyst · BU-West",
    diffs: [
      { field: "Booked Rate", oldVal: "83.95", newVal: "84.12", changed: true },
      { field: "Bank Margin", oldVal: "0.08", newVal: "0.06", changed: true },
      { field: "Delivery Date To", oldVal: "2026-06-30", newVal: "2026-07-15", changed: true },
      { field: "Currency", oldVal: "USD", newVal: "USD", changed: false },
    ],
  },
  {
    id: "exp",
    label: "Export #EXP-2026-104",
    module: "Export Register",
    submittedBy: "Finance User · BU-North",
    diffs: [
      { field: "Exposure Amount", oldVal: "$420,000", newVal: "$450,000", changed: true },
      { field: "Linked hedgeDeals", oldVal: "[FWD-3990]", newVal: "[FWD-3990, FWD-4021]", changed: true },
      { field: "Exposure Type", oldVal: "Confirmed Order", newVal: "Shipment", changed: true },
      { field: "PO Number", oldVal: "PO-8821", newVal: "PO-8821", changed: false },
    ],
  },
];

export const FX_RBAC_ROLES = [
  {
    id: "super-admin",
    role: "Super Admin",
    scope: "Platform & Organization Setup",
    points: [
      "Create, edit, and manage Client Organizations (Admins)",
      "Configure Business Units (unitCode) and Banks with Margin & Spread",
      "Define Risk Management Policy: Consolidated/Standalone & Gross/Net",
      "Set 12-month tenure criteria for Export & Import benchmarks",
    ],
  },
  {
    id: "admin",
    role: "Admin",
    scope: "Treasury Head & Approvals",
    points: [
      "Create and manage Users with assigned Business Units & Banks",
      "Set granular View, Add, Edit, Delete permissions per FX module",
      "Approve or Reject pending edits with side-by-side field diffing",
      "Switch context with View-As-User to inspect any user's dashboard",
    ],
  },
  {
    id: "user",
    role: "User",
    scope: "Day-to-Day FX Operations",
    points: [
      "Access only assigned Business Units, Banks, and permitted modules",
      "Add exposures, settlements, forwards & bulk-upload Excel templates",
      "Track live Pending, Approved, and Rejected status counts",
      "Export filtered registers and summaries to .xlsx in one click",
    ],
  },
];

export const FX_TECH_STACK = [
  "React 18",
  "TypeScript",
  "Chakra UI",
  "MobX",
  "Chart.js & Recharts",
  "Formik & Yup",
  "ExcelJS & SheetJS",
  "jsPDF",
];

export const FX_FAQS = [
  {
    question: "Who is the FX Management Platform built for?",
    answer:
      "It is built for corporate treasury and finance teams, exporters, importers, and FX advisory firms managing multi-currency, multi-bank, and multi-business-unit exposures.",
  },
  {
    question: "How does Risk Management Policy (RMP) compliance work?",
    answer:
      "Super Admins configure RMP scope (Consolidated or Standalone per Business Unit), basis (Gross or Net), and min/max hedging rules along with 12-month tenure benchmarks. The dashboard compares Current Hedging % against Prescribed Hedging % to surface gaps immediately.",
  },
  {
    question: "Can we upload existing FX data from Excel spreadsheets?",
    answer:
      "Yes. Across core registers—Export, Import, Daily Exposure, PCFC, Forward, Forward Cancellation, EEFC, MTM, and RP—you can download a sample .xlsx template, bulk-upload rows with automatic validation and row-by-row error details, and export full filtered datasets.",
  },
  {
    question: "How does the Maker-Checker approval workflow protect data?",
    answer:
      "Admins review edits inside a side-by-side comparison drawer showing Field, Original Value, and New Value—highlighting modified fields and recursively comparing nested arrays like hedgeDeals—before approving or rejecting with one click.",
  },
  {
    question: "Which currency pairs are supported?",
    answer:
      "The platform supports 20+ currency pairs including USDINR, EURINR, CNYINR, GBPINR, JPYINR, CHFINR, RUBINR, AEDINR, SEKINR, SGDINR, BRLINR, CADINR, INRKRW, AUDINR, TRYINR, INRIDR, ZARINR, INRARS, SARINR, and MXNINR.",
  },
  {
    question: "How are user permissions and multi-unit access controlled?",
    answer:
      "Through a 3-tier hierarchy (Super Admin -> Admin -> User). Admins assign specific Business Units and Banks to each user and toggle View, Add, Edit, and Delete permissions independently across every FX module.",
  },
];
