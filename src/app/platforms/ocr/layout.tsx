import type { Metadata } from "next";
import { buildPageMetadata } from "../../components/utils/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "AI OCR & Document Extraction | TechSahayata",
  description:
    "Intelligent OCR and automated text recognition for invoices, forms, IDs, and business documents by TechSahayata.",
  path: "/platforms/ocr",
  keywords: ["AI OCR", "Text Recognition", "Document Extraction", "TechSahayata"],
});

export default function OcrLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
