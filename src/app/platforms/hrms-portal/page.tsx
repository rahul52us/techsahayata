import type { Metadata } from "next";
import { ArrowRight, Mail } from "lucide-react";
import Link from "next/link";
import { salesEmail } from "../../demo/demoOptions";
import HrmsArchitecture from "../../components/Products/Hrms/HrmsArchitecture";
import HrmsBenefits from "../../components/Products/Hrms/HrmsBenefits";
import HrmsExplorer from "../../components/Products/Hrms/HrmsExplorer";
import HrmsFaq, { hrmsFaqs } from "../../components/Products/Hrms/HrmsFaq";
import HrmsPreview from "../../components/Products/Hrms/HrmsPreview";
import HrmsNav from "../../components/Products/Hrms/HrmsNav";
import HrmsWorkflows from "../../components/Products/Hrms/HrmsWorkflows";
import styles from "./hrms.module.css";

const title = "HRMS Portal | Attendance, Leave & Payroll | TechSahayata";
const description = "Explore TechSahayata HRMS Portal for onboarding, attendance, leave and payroll. See 12 modules, try sample workflows or request a personalized demo.";
const url = "https://www.techsahayata.com/platforms/hrms-portal";
const image = {
  url: new URL("/assets/hrms/share.jpg", url).href,
  width: 1200,
  height: 630,
  alt: "TechSahayata HRMS Portal with the HR dashboard and employee overview",
};
const demoHref = "/demo?product=hrms-portal";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: "website", siteName: "TechSahayata", url, title, description, images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

const productData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "HRMS Portal",
      url,
      description,
      image: image.url,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      publisher: { "@type": "Organization", name: "TechSahayata" },
    },
    {
      "@type": "FAQPage",
      "@id": url + "#faq",
      mainEntity: hrmsFaqs.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

export default function HrmsPortalPage() {
  return (
    <main className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productData).replace(/</g, "\\u003c") }} />
      <section id="overview" aria-labelledby="hrms-title" className={styles.hero}>
        <div className={styles.backdrop} aria-hidden="true">
          <svg viewBox="0 0 1440 660" preserveAspectRatio="none" fill="none">
            {Array.from({ length: 24 }, (_, i) => (
              <path
                key={i}
                d={`M-20 ${135 + i * 14} C195 ${180 + i * 6} 160 ${540 - i * 7} 685 545 S1170 ${160 + i * 14} 1460 ${110 + i * 16}`}
                stroke="currentColor"
                strokeWidth="1"
              />
            ))}
          </svg>
        </div>
        <HrmsPreview demoHref={demoHref} />
      </section>

      <HrmsNav demoHref={demoHref} />

      <HrmsExplorer />

      <HrmsWorkflows />

      <HrmsBenefits />

      <HrmsArchitecture />

      <HrmsFaq />

      <section id="sales" aria-labelledby="demo-title" className="mx-auto max-w-6xl px-5 py-14 text-center md:px-10 md:py-20">
        <h2 id="demo-title" className="text-balance text-3xl font-bold md:text-4xl">Explore the HRMS Portal</h2>
        <p className="mx-auto mt-3 max-w-xl text-base leading-7 text-slate-600">
          Explore attendance, shifts, and approval workflows in an interactive HRMS walkthrough.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-4 text-[15px] font-semibold">
          <Link href={demoHref} prefetch={false} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 text-white hover:bg-primary-hover">
            Request a demo <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <a className="inline-flex items-center gap-2 text-primary hover:underline" href={"mailto:" + salesEmail + "?subject=HRMS%20Portal%20enquiry"}>
            <Mail size={17} aria-hidden="true" /> {salesEmail}
          </a>
        </div>
      </section>
    </main>
  );
}
