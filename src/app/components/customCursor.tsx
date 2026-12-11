"use client";

import { useEffect, useRef } from "react";

import { useContextCursor } from "../context/CursorContext";

export default function CustomCursor() {
  /** for hovering */

  // 커서 참조
  const cursorRef = useRef<HTMLDivElement | null>(null);

  // define gloable context value
  const { isHovering, setIsHovering } = useContextCursor();

  useEffect(() => {
    if (cursorRef.current == null) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (cursorRef.current == null) return;
      cursorRef.current.style.top = `${e.pageY}px`;
      cursorRef.current.style.left = `${e.pageX}px`;
    };

    // `mousemove` 이벤트로 커서 위치 추적
    document.addEventListener("mousemove", handleMouseMove);

    // `mouseenter`와 `mouseleave`로 hover 상태 추적
    const handleHover = (e: MouseEvent) => {
      if (e.target instanceof HTMLElement) {
        // 단순 호버 전용
        if (e.target.matches(".hoverable")) {
          setIsHovering(true);
        } else {
          setIsHovering(false);
        }
      }
    };

    const handleClick = () => {
      if (cursorRef.current == null) return;
      cursorRef.current.classList.add("expand");
      setTimeout(() => {
        if (cursorRef.current == null) return;
        cursorRef.current.classList.remove("expand");
      }, 500);
    };
    document.addEventListener("mouseover", handleHover);
    document.addEventListener("mouseout", handleHover);
    document.addEventListener("click", handleClick);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleHover);
      document.removeEventListener("mouseout", handleHover);
      document.removeEventListener("click", handleClick);
    };
  }, [setIsHovering]);

  return (
    <div className={`cursor ${isHovering ? "hovering" : ""}`} ref={cursorRef} />
  );
}
