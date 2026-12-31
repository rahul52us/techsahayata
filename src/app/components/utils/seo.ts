import type { Metadata } from "next";

export const SITE_URL = "https://www.techsahayata.com";
export const SITE_NAME = "TechSahayata";
export const SITE_LOGO_URL = `${SITE_URL}/assets/techsahayata-logo.png`;

export interface SeoImage {
  url: string;
  width?: number;
  height?: number;
  alt?: string;
  type?: string;
}

export const DEFAULT_OG_IMAGE: SeoImage = {
  url: "/assets/techsahayata-logo.png",
  width: 1200,
  height: 630,
  alt: "TechSahayata — AI-Native SaaS Platforms & Custom Websites",
  type: "image/png",
};

interface BuildPageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: SeoImage;
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  image = DEFAULT_OG_IMAGE,
  noIndex = false,
}: BuildPageMetadataOptions): Metadata {
  const normalizedPath = path === "/" ? "/" : path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = normalizedPath === "/" ? SITE_URL : `${SITE_URL}${normalizedPath}`;
  const resolvedImageUrl = image.url.startsWith("http")
    ? image.url
    : `${SITE_URL}${image.url.startsWith("/") ? image.url : `/${image.url}`}`;

  const ogImage = {
    url: resolvedImageUrl,
    width: image.width ?? 1200,
    height: image.height ?? 630,
    alt: image.alt ?? title,
    ...(image.type ? { type: image.type } : {}),
  };

  return {
    title,
    description,
    ...(keywords?.length ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_IN",
      url: canonicalUrl,
      title,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [resolvedImageUrl],
    },
  };
}
