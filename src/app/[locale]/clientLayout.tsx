"use client";

import { useState } from "react";
import Header from "../components/header";
import Loading from "../components/loading";

export default function ClientLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [loading, setLoading] = useState(true);

  return loading ? (
    <div className="max-w-[1921px] m-auto ">
      {/* Intro background on its own full-viewport layer: the intro text stays in
          the 1921px column, but on wider screens its colour must reach the edges */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-40 bg-[var(--page-bg)] dark:bg-black"
      />
      <Loading setLoading={setLoading} />
    </div>
  ) : (
    <div className="max-w-[1921px] m-auto ">
      <Header />
      {children}
    </div>
  );
}
