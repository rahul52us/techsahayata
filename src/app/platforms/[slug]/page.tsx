import { buildPageMetadata, SITE_NAME, SITE_URL } from "@/app/components/utils/seo";
import { PRODUCT_PORTFOLIO } from "@/app/platforms/productsData";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Layers,
  Sparkles,
  Users,
} from "lucide-react";
import type { Metadata } from "next";
import { Fredoka } from "next/font/google";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductFaqSection, {
  type ProductFaqItem,
} from "../../components/common/ProductFaqSection";

function buildProductFaqs(
  name: string,
  category: string,
  features: string[],
  idealFor: string[]
): ProductFaqItem[] {
  return [
    {
      question: `Who is ${name} designed for?`,
      answer: `${name} is purpose-built for ${idealFor.join(", ")} looking to streamline ${category.toLowerCase()} workflows in a unified platform.`,
    },
    {
      question: `What are the core modules included in ${name}?`,
      answer: `Out of the box, ${name} includes ${features.join(", ")}, with configurable settings tailored to your organization's workflow.`,
    },
    {
      question: `Can ${name} be customized with our branding and existing tools?`,
      answer: `Yes. ${name} supports custom branding, role-based access control, and API/webhook integrations to connect cleanly with your existing systems.`,
    },
    {
      question: `How do we get a live demo or onboarding for ${name}?`,
      answer: `You can explore a live walkthrough via the Connect page to see how the architecture fits your workflow.`,
    },
  ];
}

const heroFont = Fredoka({
  subsets: ["latin"],
  weight: ["600", "700"],
});

export function generateStaticParams() {
  return PRODUCT_PORTFOLIO.filter(
    (p) =>
      p.slug !== "vendorflow" &&
      p.slug !== "hrms-portal" &&
      p.slug !== "school-management-system" &&
      p.slug !== "travel-management-crm" &&
      p.slug !== "workflow-approval-management" &&
      p.slug !== "fx-financial-tools" &&
      p.slug !== "toolsahayata"
  ).map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCT_PORTFOLIO.find((p) => p.slug === slug);

  if (!product) {
    return buildPageMetadata({
      title: "Product Not Found | TechSahayata",
      description: "The requested TechSahayata platform could not be found.",
      path: `/platforms/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `${product.name} | TechSahayata Products`,
    description: product.description,
    path: `/platforms/${slug}`,
    keywords: [product.name, "TechSahayata", "SaaS Platform"],
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = PRODUCT_PORTFOLIO.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = PRODUCT_PORTFOLIO.filter(
    (p) => p.slug !== product.slug
  ).slice(0, 3);
  const productFaqs = buildProductFaqs(
    product.name,
    product.category,
    product.features,
    product.idealFor
  );

  return (
    <main className="w-full overflow-x-clip bg-white text-slate-900">
      {/* Hero */}
      <section
        className="relative overflow-hidden text-white"
        style={{ backgroundColor: "var(--theme-header-background-start)" }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(rgba(186,230,253,0.55) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-white"
        />

        <div className="relative z-10 mx-auto max-w-[1200px] px-4 pb-16 pt-24 sm:px-6 sm:pb-20 sm:pt-28 lg:px-10">
          {/* Breadcrumb */}
          <div className="mb-5 flex flex-wrap items-center gap-1.5 text-xs font-medium text-blue-200/80">
            <Link
              href="/platforms"
              className="inline-flex items-center gap-1 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Platforms</span>
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-blue-300/60" />
            <span className="font-semibold text-sky-300">{product.name}</span>
          </div>

          <div className="max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-white/[0.07] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-sky-200">
              <Sparkles className="h-3.5 w-3.5 text-sky-300" />
              <span>{product.category}</span>
            </div>

            <h1
              className={`${heroFont.className} font-bold leading-[1.1] tracking-[-0.02em] text-white`}
              style={{ fontSize: "clamp(1.65rem, 3.2vw, 2.85rem)" }}
            >
              {product.name}
            </h1>

            <p className="mt-2 text-sm font-semibold text-sky-300 sm:text-base">
              {product.subtitle}
            </p>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-blue-100/85 sm:text-base">
              {product.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/demo"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--theme-primary)] via-blue-500 to-[var(--theme-secondary)] px-6 py-2.5 text-sm font-bold text-white shadow-[0_12px_30px_rgba(37,99,235,0.4)] transition-all hover:-translate-y-0.5"
              >
                <span>Request a Demo</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/connect"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.08] px-6 py-2.5 text-sm font-bold text-white backdrop-blur-md transition-all hover:border-white/40 hover:bg-white/[0.14]"
              >
                <span>Connect in Chat</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities & Ideal Teams */}
      <section className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Core Modules */}
          <div className="lg:col-span-8">
            <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
              <Layers className="h-4 w-4" />
              <span>Core Capabilities</span>
            </div>
            <h2
              className={`${heroFont.className} text-xl font-bold text-slate-900 sm:text-2xl`}
            >
              What&apos;s Included in {product.name}
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {product.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-3 rounded-2xl border border-slate-200/90 bg-slate-50/70 p-4"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-semibold text-slate-800">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Ideal For + CTA Card */}
          <div className="space-y-5 lg:col-span-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                <Users className="h-4 w-4 text-blue-600" />
                <span>Ideal For</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.idealFor.map((team) => (
                  <span
                    key={team}
                    className="rounded-full border border-blue-200/80 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700"
                  >
                    {team}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-950 via-[#081533] to-[#0f295c] p-5 text-white">
              <h3 className="text-base font-bold">
                Interested in {product.name}?
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-blue-100/80">
                Explore a live walkthrough or ask about the system architecture
                and module integrations.
              </p>
              <Link
                href="/demo"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-4 py-2.5 text-xs font-bold text-white transition-all hover:brightness-110"
              >
                <span>Schedule Walkthrough</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ProductFaqSection
        id="faq"
        eyebrow="Got questions?"
        title="Frequently Asked"
        highlight="Questions."
        description={`Answers to common questions about ${product.name}, its modules, customization, and onboarding.`}
        faqs={productFaqs}
        quickHighlights={[
          {
            question: `Who uses ${product.name}?`,
            answer: `Built for ${product.idealFor.join(", ")}.`,
          },
          {
            question: "Can we customize workflows & branding?",
            answer:
              "Yes—configurable permissions, branding, and API integrations included.",
          },
        ]}
      />

      <section className="mx-auto max-w-[1200px] px-4 pb-12 sm:px-6 sm:pb-16 lg:px-10">
        {/* Explore Other Products */}
        <div className="border-t border-slate-200 pt-10">
          <div className="flex items-center justify-between gap-4">
            <h2
              className={`${heroFont.className} text-lg font-bold text-slate-900 sm:text-xl`}
            >
              Explore More Products
            </h2>
            <Link
              href="/platforms"
              className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700 sm:text-sm"
            >
              <span>All Platforms</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {relatedProducts.map((item) => (
              <Link
                key={item.slug}
                href={item.route}
                className="group rounded-2xl border border-slate-200 bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
              >
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                  {item.category}
                </span>
                <h3 className="mt-1 text-sm font-bold text-slate-900 group-hover:text-blue-600">
                  {item.name}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-slate-600">
                  {item.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
