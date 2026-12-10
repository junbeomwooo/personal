"use client";

import { useEffect, useState, type ComponentType } from "react";

type Props = { content: string };

/**
 * react-shuffle-text reads `window` as soon as it is imported, so it breaks server
 * rendering. The server and the first paint get the plain text; the shuffle effect
 * is loaded in the browser and takes over once it is ready.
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

  return Shuffle ? <Shuffle content={content} /> : <>{content}</>;
}
