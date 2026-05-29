import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

export function buildMetadata(opts: {
  title: string;
  description: string;
  path?: string;
}): Metadata {
  const url = new URL(opts.path ?? "/", siteConfig.url).toString();
  const images = [
    {
      url: new URL("/og-placeholder.svg", siteConfig.url).toString(),
      width: 1200,
      height: 630,
      alt: `${siteConfig.name} — Open Graph`
    }
  ];

  return {
    title: opts.title,
    description: opts.description,
    metadataBase: new URL(siteConfig.url),
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: siteConfig.name,
      title: opts.title,
      description: opts.description,
      images
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: images.map((i) => i.url)
    }
  };
}
