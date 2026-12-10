"use client";

import { useEffect, useState } from "react";
import Header from "../components/header";
import Loading from "../components/loading";
import { INTRO_COOKIE } from "../lib/site";

// React 18's types do not know the `inert` attribute yet
const INERT = { inert: "" } as Record<string, string>;

// Lives as long as the browser tab's JavaScript does. Switching language mounts this
// layout again, and the router may reuse the first page load's showIntro=true; this
// flag stops the intro from playing a second time. It is false during hydration, so
// the first render still matches the server HTML.
let introPlayed = false;

export default function ClientLayout({
  children,
  showIntro,
}: Readonly<{ children: React.ReactNode; showIntro: boolean }>) {
  const [introOpen, setIntroOpen] = useState(() => showIntro && !introPlayed);
  // inert / aria-hidden are added only once JavaScript runs: in the server HTML they
  // would leave a visitor without JavaScript with a page they can see but not use
  const [hydrated, setHydrated] = useState(false);
  const locked = introOpen && hydrated;

  // Remember for this browser session that the intro has been shown.
  // No Expires / Max-Age: the browser drops the cookie when it closes.
  useEffect(() => {
    setHydrated(true);
    if (showIntro) {
      introPlayed = true;
      document.cookie = `${INTRO_COOKIE}=1; path=/; SameSite=Lax`;
    }
  }, [showIntro]);

  return (
    <div className="max-w-[1921px] m-auto ">
      {/* The page is always rendered, so the server HTML carries the real content.
          While the intro covers it, it can't be scrolled or reached with Tab.
          The key changes when the intro closes: the page mounts again and its
          entrance animations play at the reveal instead of behind the intro. */}
      <div
        key={introOpen ? "behind-intro" : "revealed"}
        className={introOpen ? "h-dvh overflow-hidden intro-locked" : undefined}
        aria-hidden={locked || undefined}
        {...(locked ? INERT : {})}
      >
        <Header />
        {children}
      </div>

      {introOpen && (
        <>
          {/* Intro background on its own full-viewport layer: the intro text stays in
              the 1921px column, but on wider screens its colour must reach the edges */}
          <div
            aria-hidden="true"
            className="intro-layer fixed inset-0 z-40 bg-[var(--page-bg)] dark:bg-black"
          />
          <Loading setLoading={setIntroOpen} />
          {/* Without JavaScript the intro would never finish: show the page instead */}
          <noscript>
            <style>
              {".intro-layer{display:none!important}.intro-locked{height:auto!important;overflow:visible!important}"}
            </style>
          </noscript>
        </>
      )}
    </div>
  );
}
