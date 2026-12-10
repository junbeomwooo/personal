import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export type Page = "home" | "about" | "project" | "contact";

export const PAGE_PATHS: Record<Page, string> = {
  home: "",
  about: "/about",
  project: "/project",
  contact: "/contact",
};

const OG_LOCALES: Record<string, string> = { en: "en_US", da: "da_DK" };

/**
 * Title, description, link-preview card and language links for one page.
 * URLs are relative: the layout's metadataBase makes them absolute.
 */
export async function pageMetadata(locale: string, page: Page): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "Metadata" });
  const path = PAGE_PATHS[page];
  const url = `/${locale}${path}`;
  const title = t(`${page}Title`);
  const description = t(`${page}Description`);
  const image = { url: "/og.png", width: 1200, height: 630, alt: t("ogAlt") };

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
      languages: { en: `/en${path}`, da: `/da${path}`, "x-default": `/en${path}` },
    },
    // A page's openGraph replaces the layout's, so the image is set here every time
    openGraph: {
      type: "website",
      siteName: "Junbeom Woo",
      url,
      title,
      description,
      locale: OG_LOCALES[locale] ?? "en_US",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}
