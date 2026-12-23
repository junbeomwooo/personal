"use client";

import { RingLoader } from "react-spinners";
import { useTheme } from "next-themes";

// Spinner shown while a page loads (every loading.tsx under [locale]).
// h-dvh: the height of the visible screen, so the spinner sits in its exact
// middle on any screen (a fixed 900px box put it off centre).
export default function PageLoading() {
  const { resolvedTheme } = useTheme();

  return (
    <div className="w-full h-dvh flex justify-center items-center">
      <RingLoader
        color={resolvedTheme === "dark" ? "white" : "black"}
        size={100}
      />
    </div>
  );
}
