import type { Metadata, Viewport } from "next";
import { JetBrains_Mono } from "next/font/google";
import "../styles/globals.css";
import { ThemeProvider } from "../context/theme-provider";
import { getMessages } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { cookies } from "next/headers";
import ClientLayout from "./clientLayout";
import CustomCursor from "../components/customCursor";
import { CursorProvider } from "../context/CursorContext";
import { INTRO_COOKIE, SITE_URL } from "../lib/site";

// Monospace font for devices without Monaco; the full stack is --font-mono in globals.css
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
  // Off: Macs use their installed Monaco, so they should not download this file
  preload: false,
  // Off: its Arial-based fallback face would draw symbols such as ▲ before Menlo could
  adjustFontFallback: false,
});

// Shared by every page; each page adds its own title, description and preview card
// (pageMetadata in lib/seo.ts). metadataBase turns their relative URLs into absolute ones.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // The logo on a dark square: logo.png alone is white on transparent and vanished
  // on light tabs and in Google results. Sizes are multiples of 48px, as Google asks.
  icons: {
    icon: [
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
  },
};

// Tells search engines who the site is about (schema.org Person)
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Junbeom Woo",
  jobTitle: "Full Stack Developer",
  url: SITE_URL,
  image: `${SITE_URL}/jun.png`,
  sameAs: ["https://github.com/junbeomwooo", "https://www.linkedin.com/in/woojunbeom/"],
};

// maximum-scale / user-scalable=no 는 넣지 않음: 사용자의 확대(접근성)를 막기 때문
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
  params: { locale },
}: Readonly<{
  children: React.ReactNode;
  params: { locale: string };
}>) {
  // Ensure that the incoming `locale` is valid
  if (!routing.locales.includes(locale as "en" | "da")) {
    notFound();
  }

  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();

  // The intro plays once per browser session: ClientLayout sets this cookie when it starts
  const showIntro = !cookies().has(INTRO_COOKIE);

  return (
    <html
      lang={locale}
      className={jetbrainsMono.variable}
      // next-themes sets the theme class on <html> before React loads
      suppressHydrationWarning
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <NextIntlClientProvider messages={messages}>
            <CursorProvider>
              <CustomCursor />
              <ClientLayout showIntro={showIntro}>{children}</ClientLayout>
            </CursorProvider>
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
