export interface ToolSahayataPair {
  id: string;
  problemTitle: string;
  problemDetail: string;
  solutionTitle: string;
  solutionDetail: string;
  impact: string;
}

export interface ToolSahayataFlowStage {
  step: string;
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  items: string[];
  resultingStatus: string;
}

export interface ToolSahayataStatus {
  label: string;
  description: string;
  tone: "slate" | "sky" | "amber" | "orange" | "emerald" | "rose" | "stone";
}

export interface ToolSahayataImageItem {
  src?: string;
  mockType?: "workflow" | "task-manager";
  alt: string;
  label: string;
  routeLabel: string;
}

export interface ToolSahayataFeatureTab {
  id: string;
  label: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  points: string[];
  images: ToolSahayataImageItem[];
  metricBadge: string;
}

export interface ToolSahayataDeepSection {
  id: string;
  eyebrow: string;
  badge: string;
  title: string;
  highlight: string;
  description: string;
  capabilities: string[];
  techTags: string[];
  images: ToolSahayataImageItem[];
  statValue: string;
  statLabel: string;
  accent: "blue" | "sky" | "indigo" | "emerald" | "amber" | "cyan" | "rose";
}

export interface ToolDirectoryCategory {
  id: string;
  name: string;
  count: number;
  summary: string;
  tools: string[];
}

export interface ToolSahayataTeam {
  id: string;
  role: string;
  summary: string;
  points: string[];
  workspace: string;
  metric: string;
  metricLabel: string;
  rows: { label: string; detail: string; status: string }[];
}

export interface ToolSahayataPillar {
  title: string;
  description: string;
}

export interface ToolSahayataFaq {
  question: string;
  answer: string;
}

export const TOOLSAHAYATA_LIVE_URL =
  process.env.NEXT_PUBLIC_TOOLSAHAYATA_URL || "/demo";

export const TOOLSAHAYATA_HERO_PREVIEWS: ToolSahayataImageItem[] = [
  {
    src: "/assets/toolsahayata/pdf-to-word.png",
    alt: "ToolSahayata PDF to Word Converter interface",
    label: "PDF → Word",
    routeLabel: "toolsahayata.app / pdf-to-word",
  },
  {
    src: "/assets/toolsahayata/ai-ocr.png",
    alt: "ToolSahayata AI OCR Document Workspace",
    label: "AI OCR",
    routeLabel: "toolsahayata.app / ocr-workspace",
  },
  {
    mockType: "workflow",
    alt: "ToolSahayata Visual Multi-Step Workflow Builder",
    label: "Workflows",
    routeLabel: "toolsahayata.app / workflow-builder",
  },
  {
    src: "/assets/toolsahayata/cv-builder.png",
    alt: "ToolSahayata CV Engine Pro live resume builder",
    label: "CV Engine",
    routeLabel: "toolsahayata.app / cv-builder",
  },
  {
    src: "/assets/toolsahayata/qr-generator.png",
    alt: "ToolSahayata QR Code Generator with custom frames",
    label: "QR Studio",
    routeLabel: "toolsahayata.app / qr-generator",
  },
];

export const TOOLSAHAYATA_PROBLEM_VS_SOLUTION = {
  heading: "Stop Juggling 15 Different Tool Websites.",
  subheading:
    "Replace ad-cluttered single-purpose sites and repetitive manual uploads with one fast, privacy-first digital toolkit.",
  traditional: {
    label: "Scattered Tool Sites",
    badge: "Fragmented & Repetitive",
    items: [
      "Opening 10 tabs for different tools",
      "Re-uploading files between steps",
      "Intrusive ads, popups & paywalls",
      "No OCR or document Q&A built in",
      "Risky permanent file share links",
      "Zero task or workflow history",
    ],
  },
  platform: {
    label: "With ToolSahayata",
    badge: "Unified & Fast",
    items: [
      "60+ tools in one clean workspace",
      "Auto carry-forward workflow chains",
      "Local browser processing & AES security",
      "Built-in AI OCR & Q&A extraction",
      "24h expiring QR share links + cron cleanup",
      "Saved workflows, Kanban tasks & CV builder",
    ],
  },
  pairs: [
    {
      id: "tab-chaos",
      problemTitle: "Opening 10 tabs for different tools",
      problemDetail:
        "Switching between separate sites for PDFs, images, JSON, QR codes, and encoders breaks focus every day.",
      solutionTitle: "60+ tools in one clean workspace",
      solutionDetail:
        "12 organized tool categories with global search, dark mode, and consistent UX across every utility.",
      impact: "12+ tool categories",
    },
    {
      id: "manual-reupload",
      problemTitle: "Re-uploading files between steps",
      problemDetail:
        "Converting PDF to images, compressing them, then re-merging requires downloading and uploading over and over.",
      solutionTitle: "Auto carry-forward workflow chains",
      solutionDetail:
        "Visual Workflow Builder checks input/output compatibility and passes each step's output straight to the next.",
      impact: "Zero re-uploads",
    },
    {
      id: "privacy-risk",
      problemTitle: "Uploading sensitive files to unknown servers",
      problemDetail:
        "Many free utility sites keep documents indefinitely, inject ads, or lack encryption for private assets.",
      solutionTitle: "Local browser processing & AES security",
      solutionDetail:
        "Run QR generation, formatting, encoding, BG removal, and AES encryption locally — server files auto-cleanup.",
      impact: "Privacy-first engine",
    },
    {
      id: "dumb-ocr",
      problemTitle: "Manual retyping from scanned PDFs",
      problemDetail:
        "Basic converters lose table structure, miss form fields, and offer no way to ask questions about long documents.",
      solutionTitle: "Built-in AI OCR & Q&A extraction",
      solutionDetail:
        "Extract paragraphs, structured tables, key-value fields, and words — then query the text with AI Q&A.",
      impact: "Tables + fields + Q&A",
    },
    {
      id: "unsafe-sharing",
      problemTitle: "Risky permanent file share links",
      problemDetail:
        "Emailing large files or sending permanent links leaves sensitive documents exposed long after they're needed.",
      solutionTitle: "24h expiring QR share links + cron cleanup",
      solutionDetail:
        "Upload once for a unique share URL & scannable QR code — hourly cron jobs wipe expired files automatically.",
      impact: "Auto-expiring links",
    },
    {
      id: "no-workspace",
      problemTitle: "No place to track work or build CVs",
      problemDetail:
        "Utility sites forget your context the second you close the tab — forcing separate apps for tasks and resumes.",
      solutionTitle: "Saved workflows, Kanban tasks & CV builder",
      solutionDetail:
        "Persist multi-step workflows, track bucketed tasks with due-date cron promotion, and export polished CVs.",
      impact: "Full productivity hub",
    },
  ] as ToolSahayataPair[],
};

export const TOOLSAHAYATA_FLOW_STAGES: ToolSahayataFlowStage[] = [
  {
    step: "01",
    id: "input",
    title: "Upload File or Paste Data",
    shortTitle: "Upload / Input",
    summary:
      "Drop PDFs, Word/Excel files, images, ZIP archives, or paste JSON, code, Base64, Binary, and regex strings directly into the dropzone.",
    items: [
      "Drag-and-drop multi-file uploads (up to 50 PDFs / 100 images / 50 MB QR share)",
      "Instant MIME-type and extension validation before processing begins",
      "Works seamlessly with raw text, URLs, CSV/XLSX sheets, and scanned documents",
    ],
    resultingStatus: "Input Ready",
  },
  {
    step: "02",
    id: "select-tool",
    title: "Pick a Tool or Multi-Step Chain",
    shortTitle: "Select / Chain",
    summary:
      "Launch any standalone utility from 12 categories or load a saved Workflow pipeline that chains multiple compatible tools automatically.",
    items: [
      "Global search across 60+ PDF, Image, AI OCR, Encoding & Developer utilities",
      "Automatic Input/Output type compatibility validation between workflow steps",
      "Contextual 'Continue To' recommendations matched to your file's output format",
    ],
    resultingStatus: "Pipeline Mapped",
  },
  {
    step: "03",
    id: "configure",
    title: "Tune Settings & Extraction Options",
    shortTitle: "Configure",
    summary:
      "Dial in exact conversion parameters — from OCR page ranges and table toggles to image compression ratios and custom QR frames.",
    items: [
      "AI OCR controls: page range (all / 1-4 / single), paragraphs, tables, fields & words",
      "Image Compressor Auto-strength slider or Target file size mode",
      "QR Studio styling: frames, shapes, embedded logo & error correction levels",
    ],
    resultingStatus: "Configured",
  },
  {
    step: "04",
    id: "process",
    title: "Hybrid Local or Engine Processing",
    shortTitle: "Process",
    summary:
      "Lightweight tools execute instantaneously in the browser for maximum privacy, while heavy conversions stream live SSE progress from the Node/Python backend.",
    items: [
      "Client-side execution for formatters, encoders, QR codes, AES encryption & BG removal",
      "Server-side PDF→Word via pdf2docx + embedded image compression + LibreOffice preview",
      "Real-time Server-Sent Events (SSE) progress tracking for heavy document jobs",
    ],
    resultingStatus: "Processing",
  },
  {
    step: "05",
    id: "preview",
    title: "Preview Inline & Carry Forward",
    shortTitle: "Preview & Chain",
    summary:
      "Inspect converted documents, highlighted regex matches, live CV layouts, or extracted OCR tables before downloading — or push straight to the next tool.",
    items: [
      "Browser-native inline PDF preview generated before downloading editable DOCX",
      "One-click Carry-Forward File Transfer into compatible downstream tools",
      "Interactive AI Q&A over extracted OCR text and live Recharts visual previews",
    ],
    resultingStatus: "Verified",
  },
  {
    step: "06",
    id: "deliver",
    title: "Download, QR Share, or Auto-Cleanup",
    shortTitle: "Deliver & Share",
    summary:
      "Export clean files immediately, generate a 24-hour expiring QR share link via Cloudinary, or save workflows and Kanban tasks to your account.",
    items: [
      "Direct attachment downloads for PDF, DOCX, XLSX, CSV, ZIP, PNG & JSON",
      "Temporary `/f/[uuid]` QR share links with automatic hourly cron cleanup",
      "Temporary conversion files purged automatically after processing completes",
    ],
    resultingStatus: "Completed",
  },
];

export const TOOLSAHAYATA_STATUSES: ToolSahayataStatus[] = [
  {
    label: "Local Browser",
    description: "Zero upload — processed securely inside your device",
    tone: "emerald",
  },
  {
    label: "SSE Streaming",
    description: "Live step-by-step progress on PDF & OCR jobs",
    tone: "sky",
  },
  {
    label: "Carry-Forward",
    description: "Output auto-routed directly into the next tool",
    tone: "amber",
  },
  {
    label: "OCR + Q&A Ready",
    description: "Structured tables, fields & natural-language Q&A",
    tone: "sky",
  },
  {
    label: "24h Expiring",
    description: "QR share links purged by hourly cleanup cron",
    tone: "orange",
  },
  {
    label: "AES Encrypted",
    description: "Client-side file encryption & decryption",
    tone: "slate",
  },
  {
    label: "Auto-Scheduled",
    description: "Future tasks auto-promoted to To Do at 00:01 UTC",
    tone: "stone",
  },
];

export const TOOLSAHAYATA_FEATURE_TABS: ToolSahayataFeatureTab[] = [
  {
    id: "pdf-toolkit",
    label: "PDF Toolkit (13 Tools)",
    shortLabel: "PDF Toolkit",
    title: "Complete 13-Tool PDF Powerhouse",
    subtitle:
      "Convert, merge, split, edit, annotate, watermark, rotate, reorder, sign, number, and compare PDFs with inline preview before download.",
    metricBadge: "13 PDF Tools",
    points: [
      "PDF to Word via pdf2docx + embedded image compression & SSE progress",
      "Word to PDF & Excel to PDF powered by headless LibreOffice",
      "Merge up to 50 PDFs, split pages, rearrange order & rotate cleanly",
      "Visual PDF Editor (text, annotations, properties panel) & digital signing",
      "Custom text/image watermarks & automated page numbering",
      "PDF Difference checker to compare 2 documents side-by-side",
    ],
    images: [
      {
        src: "/assets/toolsahayata/pdf-to-word.png",
        alt: "PDF to Word Converter in ToolSahayata",
        label: "PDF to Word",
        routeLabel: "toolsahayata.app / converter / PDFtools / PDFtoWord",
      },
      {
        src: "/assets/toolsahayata/pdf-merge.png",
        alt: "Merge PDF Files in ToolSahayata",
        label: "PDF Merge",
        routeLabel: "toolsahayata.app / converter / PDFtools / Pdfmerge",
      },
    ],
  },
  {
    id: "ai-ocr",
    label: "AI Document OCR & Q&A",
    shortLabel: "AI OCR & Q&A",
    title: "AI Document OCR & Natural-Language Q&A",
    subtitle:
      "Extract clean paragraphs, structured tables, key-value fields, and word coordinates from PDFs and images — then ask questions directly about your document.",
    metricBadge: "Tables + Fields + Q&A",
    points: [
      "Supports PDF, JPG, and PNG uploads up to 10 MB",
      "Flexible page range selection: all pages, single page, or range (e.g. 1–4)",
      "Toggle paragraphs, structured tables, key-value fields (engine7) & words",
      "Built-in Document Q&A API for instant natural-language answers",
      "Automatic PDF page-count resolution before OCR dispatch",
      "Seamless preview & export of extracted content",
    ],
    images: [
      {
        src: "/assets/toolsahayata/ai-ocr.png",
        alt: "AI OCR Document Workspace in ToolSahayata",
        label: "OCR Workspace",
        routeLabel: "toolsahayata.app / converter / ocr",
      },
    ],
  },
  {
    id: "workflow-builder",
    label: "Visual Workflow Builder",
    shortLabel: "Workflows",
    title: "Multi-Step Visual Workflow Builder & Runner",
    subtitle:
      "Chain multiple compatible tools into repeatable automated pipelines — output from one tool carries straight into the next with zero re-uploading.",
    metricBadge: "Auto Carry-Forward",
    points: [
      "Build, reorder, edit, toggle & save custom workflows in MongoDB",
      "Smart Input/Output compatibility engine across 20+ formats",
      "Dedicated Workflow Runner (`/tools/workflow/run/[workflowId]`)",
      "Automatic carry-forward file transfer between consecutive steps",
      "Per-step configurable settings & auto-advance hooks",
      "Secure authenticated access with personal workflow libraries",
    ],
    images: [
      {
        mockType: "workflow",
        alt: "Visual Multi-Step Workflow Builder UI",
        label: "Workflow Studio",
        routeLabel: "toolsahayata.app / tools / workflow",
      },
    ],
  },
  {
    id: "qr-sharing",
    label: "QR Studio & File Sharing",
    shortLabel: "QR & Share",
    title: "Custom QR Generator & 24h Expiring File Sharing",
    subtitle:
      "Design branded QR codes locally in your browser or upload files up to 50 MB to generate instant scannable download links that auto-expire.",
    metricBadge: "50 MB · 24h Expiry",
    points: [
      "Upload any file up to 50 MB for an instant `/f/[uuid]` download page",
      "Generates scannable QR code PNGs backed by Cloudinary storage",
      "Hourly cron job (`cleanupFileSharesCron`) deletes expired batches & files",
      "Custom QR Generator with frames (Scan Me!, Border, Badge, Social, Ribbon)",
      "Customize shapes, center logos, error correction levels & PNG export",
      "Built-in QR Code Reader & Barcode Generator (JsBarcode / jsQR)",
    ],
    images: [
      {
        src: "/assets/toolsahayata/qr-file-sharing.png",
        alt: "QR File Sharing upload interface",
        label: "QR File Share",
        routeLabel: "toolsahayata.app / converter / qr-file-sharing",
      },
      {
        src: "/assets/toolsahayata/qr-generator.png",
        alt: "Custom QR Code Generator interface",
        label: "QR Generator",
        routeLabel: "toolsahayata.app / converter / qr-code-generator",
      },
    ],
  },
  {
    id: "image-studio",
    label: "Image Studio & BG Remover",
    shortLabel: "Image Studio",
    title: "Image Compression, Editing & Client-Side AI BG Removal",
    subtitle:
      "Optimize, resize, convert, edit, extract, and remove backgrounds from images without compromising sharpness or privacy.",
    metricBadge: "Up to 100 Images",
    points: [
      "Image Compressor with Auto strength slider & Target size modes",
      "Batch Image Type Converter (JPG, PNG, WebP, GIF — up to 50 files)",
      "Browser-based AI Background Remover (`@imgly/background-removal` + ONNX)",
      "Image Editor for cropping, rotating & color adjustments",
      "Embedded Image Extractor pulls every image straight out of PDFs",
      "Images to PDF combines up to 100 images into a single PDF or Base64",
    ],
    images: [
      {
        src: "/assets/toolsahayata/image-compressor.png",
        alt: "Image Compressor with Auto and Target size controls",
        label: "Image Compressor",
        routeLabel: "toolsahayata.app / converter / Imagetools / Imagecom",
      },
    ],
  },
  {
    id: "dev-workbench",
    label: "Developer & Encoding Suite",
    shortLabel: "Dev Suite",
    title: "Regex Studio, Formatters, Base64 & Binary Workbench",
    subtitle:
      "Every everyday developer utility in one spot — live regex highlighting, Monaco JSON validation, JWT decoding, and 24+ Base64/Binary converters.",
    metricBadge: "24+ Encoders/Decoders",
    points: [
      "Regex Studio v2.1 PRO with live match highlighting, library & cheat sheet",
      "JSON Formatter/Validator (Monaco), Code Formatter, Minifier & CSS→SCSS",
      "Text Formatter, Text Difference Checker & Text Case Converter",
      "Base64 suite: ASCII, Audio, Hex, File, URL, Image, PDF & JWT Decoder",
      "Binary suite: Text, ASCII, Hex, Base64, File & Decimal bidirectional tools",
      "Files to ZIP, ZIP Decompress & AES File Encrypt/Decrypt utilities",
    ],
    images: [
      {
        src: "/assets/toolsahayata/regex-tester.png",
        alt: "Regex Studio v2.1 PRO tester and cheat sheet",
        label: "Regex Studio",
        routeLabel: "toolsahayata.app / converter / Regextool",
      },
      {
        src: "/assets/toolsahayata/base64-encoder.png",
        alt: "ASCII to Base64 Encoder interface",
        label: "Base64 Encoder",
        routeLabel: "toolsahayata.app / converter / encoder / ascii",
      },
      {
        src: "/assets/toolsahayata/binary-converter.png",
        alt: "Text to Binary Converter interface",
        label: "Binary Converter",
        routeLabel: "toolsahayata.app / converter / binary / text-to-binary",
      },
    ],
  },
  {
    id: "data-viz",
    label: "Data Viz & Spreadsheets",
    shortLabel: "Data & Sheets",
    title: "VizPro Data Studio & Spreadsheet Converters",
    subtitle:
      "Transform CSV, Excel, or raw JSON datasets into interactive charts and convert cleanly across spreadsheet formats.",
    metricBadge: "XLSX · CSV · JSON",
    points: [
      "VizPro Studio accepts XLSX, CSV, XLS uploads or raw JSON input",
      "Interactive chart generation powered by Recharts",
      "Excel to CSV and CSV to Excel instant conversion",
      "Excel to JSON and JSON to Excel with interactive AG Grid viewer",
      "Excel to PDF export via backend processing engine",
      "Clean preview & download workflows with zero manual scripting",
    ],
    images: [
      {
        src: "/assets/toolsahayata/data-visualizer.png",
        alt: "VizPro Studio Data Visualizer upload screen",
        label: "VizPro Studio",
        routeLabel: "toolsahayata.app / converter / Datavisual",
      },
      {
        src: "/assets/toolsahayata/unit-converter.png",
        alt: "Unit Converter utility screen",
        label: "Unit Converter",
        routeLabel: "toolsahayata.app / converter / unit-converter",
      },
    ],
  },
  {
    id: "productivity",
    label: "Task Manager & CV Engine",
    shortLabel: "Tasks & CV",
    title: "Kanban Task Board & CV Engine Pro v3.0",
    subtitle:
      "Stay organized with bucketed Kanban tasks, file attachments, scheduled cron promotion, and a live drag-and-drop resume builder.",
    metricBadge: "Buckets + Drag & Drop",
    points: [
      "Kanban statuses: Future, To Do, In Progress & Completed",
      "Custom Task Buckets, priority levels (Low/Medium/High) & date filters",
      "Cloudinary file attachments linked directly to individual tasks",
      "Daily 00:01 UTC cron auto-moves due 'Future' tasks into 'To Do'",
      "CV Engine Pro v3.0 with drag-and-drop section ordering & live preview",
      "Upload profile photo, draw digital signature, pick themes & export PDF",
    ],
    images: [
      {
        mockType: "task-manager",
        alt: "ToolSahayata Kanban Task Manager with buckets and priorities",
        label: "Task Manager",
        routeLabel: "toolsahayata.app / tools / task-manager",
      },
      {
        src: "/assets/toolsahayata/cv-builder.png",
        alt: "CV Engine Pro v3.0 live resume builder",
        label: "CV Engine Pro",
        routeLabel: "toolsahayata.app / converter / Cvbuilder",
      },
    ],
  },
];

export const TOOLSAHAYATA_DEEP_SECTIONS: ToolSahayataDeepSection[] = [
  {
    id: "feature-pdf",
    eyebrow: "Feature 01 · Document Engine",
    badge: "13 Dedicated Tools",
    title: "PDF Powerhouse Built for",
    highlight: "Real-World Formatting.",
    description:
      "From faithful PDF-to-Word conversion with embedded image compression and LibreOffice preview, to merging 50 PDFs, editing text directly on pages, signing contracts, adding watermarks, and comparing two versions side-by-side.",
    capabilities: [
      "PDF → Word async SSE pipeline (pdf2docx + PyMuPDF image compression)",
      "Word → PDF & Excel → PDF via headless LibreOffice",
      "Merge (up to 50 files), Split, Rotate, Rearrange & Page Numbering",
      "Interactive PDF Editor (TextEditor, Toolbar & Properties Sidebar)",
      "Digital signatures, custom text/image watermarks & PDF Difference diff",
    ],
    techTags: ["pdf2docx", "LibreOffice", "pdf-lib", "Fabric.js", "SSE Progress"],
    images: [
      {
        src: "/assets/toolsahayata/pdf-to-word.png",
        alt: "ToolSahayata PDF to Word Converter",
        label: "PDF to Word",
        routeLabel: "/converter/PDFtools/PDFtoWord",
      },
      {
        src: "/assets/toolsahayata/pdf-merge.png",
        alt: "ToolSahayata Merge PDF Files",
        label: "PDF Merge",
        routeLabel: "/converter/PDFtools/Pdfmerge",
      },
    ],
    statValue: "13",
    statLabel: "PDF Tools",
    accent: "blue",
  },
  {
    id: "feature-ocr",
    eyebrow: "Feature 02 · Document Intelligence",
    badge: "OCR + AI Q&A",
    title: "AI Document OCR &",
    highlight: "Instant Q&A Workspace.",
    description:
      "Turn scanned PDFs, invoices, and photos into structured paragraphs, tables, key-value fields, and word-level text — then ask natural-language questions against the extracted content without leaving the page.",
    capabilities: [
      "Accepts PDF, JPG & PNG documents up to 10 MB",
      "Granular page selection: all pages, single page, or custom range (1–4)",
      "Selective toggles for Paragraphs, Tables, Key-Value Fields (engine7) & Words",
      "Integrated `/api/qna` endpoint for natural-language Q&A over extracted text",
      "Automatic PDF page counting for accurate downstream OCR requests",
    ],
    techTags: ["AI OCR", "Table Extract", "Engine7 Fields", "Document Q&A", "LangChain"],
    images: [
      {
        src: "/assets/toolsahayata/ai-ocr.png",
        alt: "ToolSahayata OCR Document Workspace",
        label: "OCR Workspace",
        routeLabel: "/converter/ocr",
      },
    ],
    statValue: "10 MB",
    statLabel: "PDF / JPG / PNG",
    accent: "indigo",
  },
  {
    id: "feature-workflow",
    eyebrow: "Feature 03 · Automation",
    badge: "No-Code Pipelines",
    title: "Visual Multi-Step",
    highlight: "Workflow Builder.",
    description:
      "Stop doing the same 3-step file conversion manually. Chain compatible tools into reusable workflows saved to your account — files automatically carry forward from one step straight into the next.",
    capabilities: [
      "Save, reorder, edit, activate/pause & delete workflows in MongoDB",
      "Real-time Input/Output format compatibility checks across 20+ types",
      "Seamless carry-forward file transfer store between consecutive tools",
      "Dedicated step-by-step runner with auto-advance execution hooks",
      "Works across PDF, Word, Excel, CSV, Image, Base64, Binary, ZIP & QR tools",
    ],
    techTags: ["MongoDB", "Carry-Forward Store", "Type Checker", "Auto-Advance", "JWT Auth"],
    images: [
      {
        mockType: "workflow",
        alt: "ToolSahayata Visual Workflow Builder showing chained tools",
        label: "Workflow Studio",
        routeLabel: "/tools/workflow",
      },
    ],
    statValue: "20+",
    statLabel: "Compatible Types",
    accent: "sky",
  },
  {
    id: "feature-qr",
    eyebrow: "Feature 04 · Instant Sharing",
    badge: "50 MB · Auto-Expiring",
    title: "QR Code Studio &",
    highlight: "Secure Temporary Sharing.",
    description:
      "Design branded QR codes with custom frames, shapes, and logos completely locally — or upload files up to 50 MB to generate instant `/f/[uuid]` download links and scannable QR codes that expire automatically after 24 hours.",
    capabilities: [
      "Upload any file up to 50 MB to Cloudinary with instant share link + QR PNG",
      "Hourly cleanup cron (`cleanupFileSharesCron`) purges expired batches & storage",
      "Custom QR Generator: Scan Me!, Border, Badge, Social & Ribbon frames",
      "Custom dot shapes, logo overlay, error-correction level & local PNG export",
      "Integrated QR Code Reader (camera/upload) & Barcode Generator",
    ],
    techTags: ["Cloudinary", "QRCode", "Node-Cron", "jsQR", "JsBarcode"],
    images: [
      {
        src: "/assets/toolsahayata/qr-generator.png",
        alt: "ToolSahayata QR Code Generator with frame styling",
        label: "QR Studio",
        routeLabel: "/converter/qr-code-generator",
      },
      {
        src: "/assets/toolsahayata/qr-file-sharing.png",
        alt: "ToolSahayata QR File Sharing interface",
        label: "QR File Sharing",
        routeLabel: "/converter/qr-file-sharing",
      },
    ],
    statValue: "24h",
    statLabel: "Auto-Cleanup",
    accent: "emerald",
  },
  {
    id: "feature-image",
    eyebrow: "Feature 05 · Visual Utilities",
    badge: "Client-Side AI",
    title: "Image Studio &",
    highlight: "Lossless Optimization.",
    description:
      "Compress images to an exact target size, batch-convert formats, edit & crop assets, extract embedded images straight from PDFs, or remove backgrounds right inside the browser using local ONNX AI.",
    capabilities: [
      "Auto strength slider & Target file-size compression (PNG, JPG, WebP)",
      "Batch Image Type Converter (JPG, PNG, WebP, GIF — up to 50 files)",
      "Client-side AI Background Remover powered by ONNX Runtime Web",
      "Full Image Editor for cropping, rotating & visual adjustments",
      "Extract all embedded images from PDFs or merge up to 100 images to PDF",
    ],
    techTags: ["ONNX Runtime", "BG Removal", "Batch Convert", "Image Crop", "PDF Extract"],
    images: [
      {
        src: "/assets/toolsahayata/image-compressor.png",
        alt: "ToolSahayata Image Compressor tool",
        label: "Image Compressor",
        routeLabel: "/converter/Imagetools/Imagecom",
      },
    ],
    statValue: "100",
    statLabel: "Max Images to PDF",
    accent: "amber",
  },
  {
    id: "feature-dev",
    eyebrow: "Feature 06 · Developer Workbench",
    badge: "24+ Encoding Tools",
    title: "Regex Studio, Formatters &",
    highlight: "Base64 / Binary Suite.",
    description:
      "A crisp developer toolbox featuring live Regex highlighting with a built-in cheat sheet, Monaco JSON & code formatters, JWT inspection, AES file encryption, ZIP archiving, and complete bidirectional Base64 & Binary conversions.",
    capabilities: [
      "Regex Studio v2.1 PRO with Tester, Pattern Library, Flags & Cheat Sheet",
      "JSON Formatter/Validator, Code Formatter, Minifier & CSS → SCSS converter",
      "Base64 Encoders/Decoders: ASCII, Audio, Hex, File, URL, Image, PDF & JWT",
      "Binary Encoders/Decoders: Text, ASCII, Hex, Base64, File & Decimal",
      "Files to ZIP (up to 100), ZIP Decompress & AES File Encrypt / Decrypt",
    ],
    techTags: ["Monaco Editor", "Prettier", "Terser", "Crypto-JS AES", "JWT"],
    images: [
      {
        src: "/assets/toolsahayata/regex-tester.png",
        alt: "ToolSahayata Regex Studio v2.1 PRO",
        label: "Regex Studio",
        routeLabel: "/converter/Regextool",
      },
      {
        src: "/assets/toolsahayata/base64-encoder.png",
        alt: "ToolSahayata ASCII to Base64 Encoder",
        label: "Base64 Encoder",
        routeLabel: "/converter/encoder/ascii",
      },
      {
        src: "/assets/toolsahayata/binary-converter.png",
        alt: "ToolSahayata Text to Binary Converter",
        label: "Binary Converter",
        routeLabel: "/converter/binary/text-to-binary",
      },
    ],
    statValue: "24+",
    statLabel: "Encoders & Decoders",
    accent: "cyan",
  },
  {
    id: "feature-data",
    eyebrow: "Feature 07 · Analytics & Converters",
    badge: "VizPro Studio",
    title: "Data Visualization &",
    highlight: "Everyday Converters.",
    description:
      "Turn XLSX, CSV, or raw JSON datasets into interactive charts with VizPro Studio, convert cleanly between Excel/CSV/JSON formats, and handle quick unit, base, speed, time, data size, and Unix timestamp conversions.",
    capabilities: [
      "VizPro Studio charts from XLSX, CSV, XLS uploads or raw JSON",
      "Bidirectional Excel ↔ CSV and Excel ↔ JSON with AG Grid viewer",
      "Unit, Base (Bin/Oct/Dec/Hex), Speed, Time & Data Size converters",
      "Unix Timestamp, Text Case & Color format utilities",
      "Fast client-side calculations with instant copy-to-clipboard output",
    ],
    techTags: ["Recharts", "AG Grid", "XLSX", "CSV Parser", "Unit Logic"],
    images: [
      {
        src: "/assets/toolsahayata/data-visualizer.png",
        alt: "ToolSahayata VizPro Studio Data Visualizer",
        label: "VizPro Studio",
        routeLabel: "/converter/Datavisual",
      },
      {
        src: "/assets/toolsahayata/unit-converter.png",
        alt: "ToolSahayata Unit Converter",
        label: "Unit Converter",
        routeLabel: "/converter/unit-converter",
      },
    ],
    statValue: "XLSX",
    statLabel: "CSV & JSON Ready",
    accent: "blue",
  },
  {
    id: "feature-productivity",
    eyebrow: "Feature 08 · Built-In Productivity",
    badge: "Tasks + CV Engine",
    title: "Kanban Task Manager &",
    highlight: "CV Engine Pro v3.0.",
    description:
      "More than file utilities — ToolSahayata includes a full authenticated Kanban Task Board with buckets, Cloudinary attachments & daily cron scheduling, plus a live split-pane Resume/CV Builder with drag-and-drop sections.",
    capabilities: [
      "Kanban board: Future, To Do, In Progress & Completed columns",
      "Custom Task Buckets, priority tags (Low/Medium/High) & date range filters",
      "Upload & manage file attachments on any task via Cloudinary",
      "Daily 00:01 UTC cron auto-transitions due Future tasks to To Do",
      "CV Engine Pro v3.0: drag-and-drop sections, photo, signature & PDF export",
    ],
    techTags: ["DnD Kit", "MongoDB", "Daily Cron", "CV Templates", "PDF Export"],
    images: [
      {
        src: "/assets/toolsahayata/cv-builder.png",
        alt: "ToolSahayata CV Engine Pro v3.0 live resume builder",
        label: "CV Engine Pro",
        routeLabel: "/converter/Cvbuilder",
      },
      {
        mockType: "task-manager",
        alt: "ToolSahayata Kanban Task Manager board",
        label: "Task Manager",
        routeLabel: "/tools/task-manager",
      },
    ],
    statValue: "v3.0",
    statLabel: "CV Engine + Kanban",
    accent: "rose",
  },
];

export const TOOL_DIRECTORY_CATEGORIES: ToolDirectoryCategory[] = [
  {
    id: "pdf",
    name: "PDF Tools",
    count: 13,
    summary: "Conversion, editing, signing, watermarking & comparison",
    tools: [
      "PDF to Word",
      "PDF to JPG",
      "Word to PDF",
      "Excel to PDF",
      "PDF Merge",
      "PDF Split",
      "PDF Edit",
      "PDF Watermark",
      "PDF Page Numbering",
      "PDF Page Rearrange",
      "PDF Rotate",
      "PDF Sign",
      "PDF Difference",
    ],
  },
  {
    id: "image",
    name: "Image Tools",
    count: 6,
    summary: "Compression, format conversion, editing & AI BG removal",
    tools: [
      "Image Compressor",
      "Image Edit",
      "Image Type Converter",
      "AI BG Remover",
      "PDF Image Extractor",
      "Images to PDF",
    ],
  },
  {
    id: "ai-automation",
    name: "AI & Automation",
    count: 4,
    summary: "OCR extraction, document Q&A & chained workflows",
    tools: [
      "AI OCR Workspace",
      "Document Q&A",
      "Visual Workflow Builder",
      "Workflow Runner",
    ],
  },
  {
    id: "qr-share",
    name: "QR & File Sharing",
    count: 4,
    summary: "Branded QR studio, barcode gen & 24h share links",
    tools: [
      "QR File Sharing (24h)",
      "QR Code Generator",
      "QR Code Reader",
      "Barcode Generator",
    ],
  },
  {
    id: "base64",
    name: "Base64 Encoders & Decoders",
    count: 12,
    summary: "Text, audio, hex, image, PDF, URL & JWT tokens",
    tools: [
      "ASCII ↔ Base64",
      "Audio ↔ Base64",
      "Hex ↔ Base64",
      "File ↔ Base64",
      "URL to Base64",
      "Base64 to Image",
      "Base64 to PDF",
      "JWT Decoder",
    ],
  },
  {
    id: "binary",
    name: "Binary Encoders & Decoders",
    count: 12,
    summary: "Bidirectional conversions between binary & core formats",
    tools: [
      "Text ↔ Binary",
      "ASCII ↔ Binary",
      "Hex ↔ Binary",
      "Base64 ↔ Binary",
      "File ↔ Binary",
      "Decimal ↔ Binary",
    ],
  },
  {
    id: "dev",
    name: "Formatters & Dev Tools",
    count: 8,
    summary: "Regex Studio, code beautifiers, minifiers & diffs",
    tools: [
      "JSON Formatter",
      "Code Formatter",
      "Code Minifier",
      "JS Formatter",
      "CSS to SCSS",
      "Regex Studio v2.1",
      "Text Formatter",
      "Text Difference Checker",
    ],
  },
  {
    id: "data",
    name: "Data, Files & Security",
    count: 8,
    summary: "Spreadsheets, charts, ZIP archives & AES encryption",
    tools: [
      "VizPro Data Visualizer",
      "Excel to CSV",
      "CSV to Excel",
      "Excel to JSON",
      "JSON to Excel",
      "Files to ZIP",
      "ZIP Decompress",
      "AES Encrypt / Decrypt",
    ],
  },
  {
    id: "productivity",
    name: "Productivity & Converters",
    count: 9,
    summary: "Task board, CV Engine Pro & everyday unit calculators",
    tools: [
      "Kanban Task Manager",
      "CV Engine Pro v3.0",
      "Unit Converter",
      "Base Converter",
      "Speed Converter",
      "Time Converter",
      "Data Size Converter",
      "Unix Timestamp",
      "Text Case Converter",
    ],
  },
];

export const TOOLSAHAYATA_TEAMS: ToolSahayataTeam[] = [
  {
    id: "developers",
    role: "Developers & Engineers",
    summary: "Debug tokens, test regex, format payloads, and convert encodings instantly.",
    points: [
      "Regex Studio v2.1 PRO with live match highlighting & cheat sheet",
      "Monaco JSON Validator, Code Formatter, Minifier & CSS→SCSS",
      "24+ Base64 & Binary bidirectional tools plus JWT Decoder",
      "VizPro Studio to chart raw JSON, CSV, and Excel payloads",
    ],
    workspace: "Developer Workbench",
    metric: "24+",
    metricLabel: "Encoding Utilities",
    rows: [
      { label: "Regex Studio v2.1", detail: "Pattern Library & Flags", status: "Ready" },
      { label: "JWT & Base64 Suite", detail: "Local Browser Processing", status: "Active" },
    ],
  },
  {
    id: "operations",
    role: "Operations & Business Teams",
    summary: "Automate repetitive document processing and share files safely with QR links.",
    points: [
      "Faithful PDF → Word & Word/Excel → PDF conversions with preview",
      "AI OCR extracts invoices, tables & key-value fields + Q&A",
      "Chain repeatable multi-step document jobs in Workflow Builder",
      "24h expiring QR File Sharing links with automatic cleanup",
    ],
    workspace: "Document Operations",
    metric: "13",
    metricLabel: "PDF Tools Ready",
    rows: [
      { label: "Invoice OCR Pipeline", detail: "Tables & Fields Extraction", status: "Active" },
      { label: "Client QR Share Link", detail: "Auto-Expires in 24h", status: "Ready" },
    ],
  },
  {
    id: "designers",
    role: "Designers & Creators",
    summary: "Compress media, remove backgrounds locally, and generate branded QR codes.",
    points: [
      "Image Compressor with Auto slider & Target size controls",
      "Client-side AI Background Remover powered by ONNX Web",
      "Batch Image Converter (JPG, PNG, WebP, GIF) & PDF Image Extractor",
      "Branded QR Code Generator with frames, shapes & logo overlays",
    ],
    workspace: "Creative Asset Studio",
    metric: "50",
    metricLabel: "Batch Files / Run",
    rows: [
      { label: "Hero Banner Compress", detail: "Auto 70% · Target Mode", status: "Active" },
      { label: "Branded QR Export", detail: "Custom Frame + Logo PNG", status: "Ready" },
    ],
  },
  {
    id: "students",
    role: "Students & Job Seekers",
    summary: "Build standout CVs, organize assignments, and handle every PDF task free.",
    points: [
      "CV Engine Pro v3.0 with drag-and-drop sections & digital signature",
      "Personal Kanban Task Board with Buckets, priorities & attachments",
      "Combine up to 100 images into PDFs, merge notes & add page numbers",
      "Unit, Base, Speed, Time & Data Size converters for quick checks",
    ],
    workspace: "Personal Productivity",
    metric: "v3.0",
    metricLabel: "CV Engine Pro",
    rows: [
      { label: "Executive Resume Draft", detail: "Drag & Drop PDF Export", status: "Ready" },
      { label: "Exam Study Board", detail: "Bucketed Kanban + Cron", status: "Active" },
    ],
  },
];

export const TOOLSAHAYATA_ARCHITECTURE_PILLARS: ToolSahayataPillar[] = [
  {
    title: "Hybrid Local + Server Engine",
    description:
      "Fast browser-native execution for encoders, QR codes, AES encryption & BG removal, paired with Node/Python power for heavy conversions.",
  },
  {
    title: "Python pdf2docx & LibreOffice",
    description:
      "Preserves table layouts and formatting while compressing embedded DOCX images and rendering inline preview PDFs via LibreOffice.",
  },
  {
    title: "SSE Real-Time Progress",
    description:
      "Long-running PDF-to-Word jobs stream live percentage and step updates to the browser using Server-Sent Events.",
  },
  {
    title: "AI OCR & Q&A Pipeline",
    description:
      "Resolves PDF page counts automatically, extracts paragraphs, tables, fields & words, and powers natural-language document Q&A.",
  },
  {
    title: "Carry-Forward Workflow Store",
    description:
      "In-app compatibility checker and file transfer store automatically route one tool's output directly into the next step's input.",
  },
  {
    title: "Cloudinary + Automated Cron",
    description:
      "QR share files expire automatically via hourly cleanup cron, while due Future tasks transition to To Do daily at 00:01 UTC.",
  },
  {
    title: "JWT Auth & MongoDB Persistence",
    description:
      "User-scoped workflows, tasks, buckets, attachments, and feedback persist securely in MongoDB behind JWT authentication.",
  },
  {
    title: "Privacy & Temporary Cleanup",
    description:
      "AES encryption runs client-side with zero key exposure, and server-side conversion artifacts are unlinked immediately after streaming.",
  },
];

export const TOOLSAHAYATA_FAQS: ToolSahayataFaq[] = [
  {
    question: "What is ToolSahayata?",
    answer:
      "ToolSahayata is an all-in-one digital productivity platform combining 60+ utilities across 12 categories — including 13 PDF tools, AI OCR with Document Q&A, a Visual Workflow Builder, 24h expiring QR File Sharing, Image Studio with BG removal, Developer & Encoding tools, VizPro Data Visualizer, a Kanban Task Manager, and CV Engine Pro v3.0.",
  },
  {
    question: "Do I need an account to use the tools?",
    answer:
      "Most conversion, formatting, encoding, PDF, image, OCR, QR, and CV utilities work immediately without logging in. An account is only required to save personal multi-step Workflows and manage your Kanban Task Manager boards with buckets and attachments.",
  },
  {
    question: "How does the Visual Workflow Builder work?",
    answer:
      "You chain multiple tools into an ordered pipeline (e.g., PDF to JPG → Image Compressor → Images to PDF → QR File Sharing). ToolSahayata validates input/output compatibility between each step and automatically carries the output file forward to the next tool with no manual re-uploads.",
  },
  {
    question: "Are my uploaded files safe and automatically deleted?",
    answer:
      "Yes. Many tools (QR generation, Base64/Binary conversions, formatters, Regex testing, BG removal, and AES encryption) run locally inside your browser. Server-side PDF conversions delete temporary files right after streaming, and QR File Sharing links auto-expire (24h default) with an hourly cleanup cron removing both database records and Cloudinary assets.",
  },
  {
    question: "What makes ToolSahayata's PDF to Word converter different?",
    answer:
      "Instead of a crude text dump, ToolSahayata runs a Python pdf2docx pipeline that preserves layouts and compresses embedded DOCX images, streams real-time SSE progress updates, and generates a headless LibreOffice preview PDF so you can inspect the result inline before downloading.",
  },
  {
    question: "What can the AI OCR & Q&A workspace extract?",
    answer:
      "You can upload PDF, JPG, or PNG files up to 10 MB, choose exact page ranges (all, single page, or range like 1–4), and selectively extract paragraphs, structured tables, key-value fields (engine7), and words. Once extracted, you can ask natural-language questions against the text using Document Q&A.",
  },
  {
    question: "How does the Task Manager's automatic scheduling work?",
    answer:
      "Tasks are organized across custom Buckets and four statuses: Future, To Do, In Progress, and Completed — complete with priorities and Cloudinary file attachments. Any task scheduled with a future due date is placed in Future and automatically promoted to To Do by a daily 00:01 UTC cron job (plus an immediate safety-net check on load).",
  },
  {
    question: "Can ToolSahayata be customized or deployed for our organization?",
    answer:
      "Yes. Because ToolSahayata is built by TechSahayata with a modular Next.js frontend and Express/MongoDB/Python backend (Docker & Render ready), it can be branded, extended with custom workflows, or deployed privately for your team.",
  },
];
