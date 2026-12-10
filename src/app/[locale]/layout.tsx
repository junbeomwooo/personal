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
import { INTRO_COOKIE } from "../lib/site";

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

export const metadata: Metadata = {
  title: "Junbeom Woo - Full Stack Developer",
  description: "Junbeom Woo's personal website",
  icons: {
    icon: "/logo.png",
  },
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
    <html lang={locale} className={jetbrainsMono.variable}>
      <body>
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
