"use client";

import { useEffect, useLayoutEffect, type RefObject } from "react";

// Runs before paint in the browser; the server has no layout to measure
const useIsoLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

// Space kept free under the header and at the bottom of the screen, in px
const GAP = 16;

/**
 * Keeps `box` clear of the fixed header (marked `data-site-header`).
 *
 * `container` fills the screen and centres `box`. When there is room, nothing
 * changes. When the centred box would reach the header, it starts just below
 * the header instead and shrinks, from its top centre, until it fits the rest
 * of the screen.
 *
 * Positions are measured from the container's top, not the window's, so a
 * slide that is off screen (About's vertical Swiper) is fitted the same way.
 */
export function useFitBelowHeader(
  container: RefObject<HTMLElement>,
  box: RefObject<HTMLElement>,
) {
  useIsoLayoutEffect(() => {
    const fit = () => {
      const c = container.current;
      const b = box.current;
      const header = document.querySelector("[data-site-header]");
      if (!c || !b || !header) return;

      // back to the CSS layout before measuring
      c.style.alignItems = "";
      c.style.paddingTop = "";
      b.style.transform = "";
      b.style.transformOrigin = "";

      // the header is fixed, so its bottom is the same distance from the top
      // of every full-screen container
      const top = header.getBoundingClientRect().bottom + GAP;
      const area = c.getBoundingClientRect();
      const rect = b.getBoundingClientRect();
      if (rect.top - area.top >= top) return;

      // the box's own scale class, if any (Project: scale-90 to scale-100)
      const base = rect.height / b.offsetHeight;
      const room = area.height - top - GAP;
      const scale = Math.min(base, room / b.offsetHeight);

      c.style.alignItems = "flex-start";
      c.style.paddingTop = `${top}px`;
      b.style.transformOrigin = "top center";
      b.style.transform = `scale(${scale})`;
    };

    fit();
    // a taller or shorter window changes the room
    window.addEventListener("resize", fit);
    // the box's own size changes when Swiper re-measures its slides after a
    // resize, or when web fonts load; scaling does not change it, so no loop
    const observer = new ResizeObserver(fit);
    if (box.current) observer.observe(box.current);
    return () => {
      window.removeEventListener("resize", fit);
      observer.disconnect();
    };
  }, [container, box]);
}
