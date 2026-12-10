"use client";

import { useEffect, useState, type ComponentType } from "react";

type Props = { content: string };

/**
 * react-shuffle-text reads `window` as soon as it is imported, so it breaks server
 * rendering. Until the library has loaded in the browser, the text is in the HTML
 * (for search engines and screen readers) but hidden on screen with sr-only:
 * the shuffle starts from an empty heading, so showing the word first would flash.
 */
export default function ShuffleText({ content }: Props) {
  const [Shuffle, setShuffle] = useState<ComponentType<Props> | null>(null);

  useEffect(() => {
    let active = true;
    import("react-shuffle-text").then((m) => {
      if (active) setShuffle(() => m.default);
    });
    return () => {
      active = false;
    };
  }, []);

  return Shuffle ? <Shuffle content={content} /> : <span className="sr-only">{content}</span>;
}
